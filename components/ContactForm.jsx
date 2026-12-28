'use client'

import { useEffect, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { LIMITS, REASONS, validateContact } from '@/lib/contact-validation'

// The only client-side surface of /contact. It validates with the shared rules, then sends each enquiry
// to two places at once: Growlinkz (the lead inbox) and /api/contact (the site's own database copy, so
// nothing is lost if either side has a problem). What the visitor sees follows Growlinkz's answer,
// { ok, message }. It never touches the database directly.
const GROWLINKZ_LEADS_URL = 'https://www.growlinkz.com/api/leads/glk_Plxv9qTCewJ1X5LPmmrayheaSMqXcwO_'
const EMPTY = { name: '', email: '', phone: '', reason: '', message: '' }
const FIELD_ORDER = ['name', 'email', 'phone', 'reason', 'message']
const SUCCESS_MESSAGE = "Thank you. We'll be in touch soon."
const SEND_FAILED = "That didn't send. Please try again."

const postJson = (url, body, signal) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })

// MUI's outlined alerts use pale severity tints that vanish on the light atmosphere: the text follows
// the page instead, and only the border and icon carry the severity colour.
const ALERT_SX = { color: 'var(--atmos-fg)', borderColor: 'var(--atmos-field)' }

// initialReason: a validated REASONS entry (from /contact?reason=...) to preselect, or '' for none.
export default function ContactForm({ initialReason = '' }) {
  const [values, setValues] = useState({ ...EMPTY, reason: initialReason })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [serverMessage, setServerMessage] = useState('')
  const [outcome, setOutcome] = useState(0) // ticks once per finished submission
  const alertRef = useRef(null)
  const honeypotRef = useRef(null)
  const formRef = useRef(null)
  // Synchronous guard: React state is not updated yet when a second click arrives in the same tick.
  const submitting = useRef(false)

  // After each finished submission (once the fields are enabled again), move focus to the outcome:
  // the first invalid field when the server rejected specific fields, otherwise the message.
  useEffect(() => {
    if (outcome === 0) return
    const fieldErrors = Object.values(errors).some(Boolean)
    if (status === 'error' && fieldErrors) focusFirstInvalid(errors)
    else alertRef.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per finished submission, not on every keystroke
  }, [outcome])

  const onChange = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    if (status === 'success') setStatus('idle')
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const focusFirstInvalid = (fieldErrors) => {
    const first = FIELD_ORDER.find((field) => fieldErrors[field])
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus()
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (submitting.current) return

    const result = validateContact(values)
    if (!result.ok) {
      setErrors(result.errors)
      setStatus('idle')
      focusFirstInvalid(result.errors)
      return
    }

    setErrors({})
    submitting.current = true
    setStatus('sending')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)

    const { name, email, phone, reason, message } = result.value
    const gotcha = honeypotRef.current?.value ?? ''

    try {
      const [growlinkz] = await Promise.allSettled([
        postJson(
          GROWLINKZ_LEADS_URL,
          { name, phone, email, interest: reason, message, page: window.location.pathname, _gotcha: gotcha },
          controller.signal,
        ).then((response) => response.json()),
        // The site's own copy. Its outcome does not change what the visitor sees.
        postJson('/api/contact', { name, email, phone, reason, message, _gotcha: gotcha }, controller.signal),
      ])

      if (growlinkz.status === 'rejected') {
        setServerMessage(SEND_FAILED)
        setStatus('error')
      } else if (growlinkz.value?.ok) {
        setValues(EMPTY)
        setStatus('success')
      } else {
        setServerMessage(growlinkz.value?.message || SEND_FAILED)
        setStatus('error')
      }
    } catch {
      setServerMessage(SEND_FAILED)
      setStatus('error')
    } finally {
      setOutcome((count) => count + 1)
      window.clearTimeout(timeout)
      submitting.current = false
    }
  }

  const sending = status === 'sending'
  const fieldProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: onChange(field),
    error: Boolean(errors[field]),
    helperText: errors[field] || undefined,
    disabled: sending,
    fullWidth: true,
  })

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={sending} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <TextField {...fieldProps('name')} label="Full Name" required autoComplete="name" slotProps={{ htmlInput: { maxLength: LIMITS.name } }} />
        <TextField {...fieldProps('email')} label="Email Address" type="email" required autoComplete="email" slotProps={{ htmlInput: { maxLength: LIMITS.email } }} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <TextField {...fieldProps('phone')} label="Phone Number" type="tel" required autoComplete="tel" slotProps={{ htmlInput: { maxLength: LIMITS.phone } }} />
        <TextField {...fieldProps('reason')} label="Reason For Contact" select required>
          {REASONS.map((reason) => (
            <MenuItem key={reason} value={reason}>
              {reason}
            </MenuItem>
          ))}
        </TextField>
      </div>
      <TextField
        {...fieldProps('message')}
        label="Message"
        required
        multiline
        minRows={5}
        placeholder="Tell us a bit about what you need..."
        slotProps={{ htmlInput: { maxLength: LIMITS.message } }}
      />

      {/* Honeypot: hidden from people and assistive tech; bots that fill it are ignored by the API. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input ref={honeypotRef} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {status === 'success' && (
        <Alert ref={alertRef} tabIndex={-1} severity="success" variant="outlined" sx={ALERT_SX}>
          {SUCCESS_MESSAGE}
        </Alert>
      )}

      {status === 'error' && (
        <Alert
          ref={alertRef}
          tabIndex={-1}
          severity="error"
          variant="outlined"
          sx={{ ...ALERT_SX, borderColor: 'var(--atmos-error)', '& .MuiAlert-icon': { color: 'var(--atmos-error)' } }}
        >
          {serverMessage}
        </Alert>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="solidRed" disabled={sending}>
          {sending ? 'Sending…' : 'Send Message'}
        </Button>
        <span role="status" aria-live="polite" className="text-sm text-atmos-muted">
          {sending ? 'Sending your message…' : ''}
        </span>
      </div>
    </form>
  )
}
