'use client'

import Link from 'next/link'
import AdminTopbar from '@/components/admin/AdminTopbar'
import CoverImageField from '@/components/admin/CoverImageField'
import useAdminForm from '@/components/admin/useAdminForm'
import { BTN_OUTLINE, BTN_RED, CONTENT, FIELD_ERROR, INPUT, LABEL } from '@/components/admin/ui'
import { validatePromo } from '@/lib/admin-validation'

// Add / Edit a pop-up announcement. Visitors see the newest active pop-up once, when they open the site.
const LIST_HREF = '/admin/popups'
const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '')

export default function PromoEditor({ record, imageEndpoint }) {
  const editing = Boolean(record)
  const form = useAdminForm({
    initial: {
      title: record?.title ?? '',
      image: record?.image ?? '',
      message: record?.message ?? '',
      buttonText: record?.buttonText ?? '',
      buttonUrl: record?.buttonUrl ?? '',
      isActive: record?.isActive ?? true,
      startsAt: toDateInput(record?.startsAt),
      endsAt: toDateInput(record?.endsAt),
    },
    validate: validatePromo,
    endpoint: editing ? `/api/admin/popups/${record.id}` : '/api/admin/popups',
    method: editing ? 'PUT' : 'POST',
    redirectTo: LIST_HREF,
    idPrefix: 'promo',
    slugFrom: null,
  })
  const { values, set, errors, message, status, alertRef, saving } = form

  return (
    <form noValidate aria-busy={saving} onSubmit={(e) => { e.preventDefault(); form.submit() }}>
      <AdminTopbar title={editing ? 'Edit Pop-up' : 'New Pop-up'} back={LIST_HREF}>
        <Link href={LIST_HREF} className={BTN_OUTLINE}>Cancel</Link>
        <button type="submit" className={BTN_RED} disabled={saving}>{saving ? 'Saving…' : 'Save Pop-up'}</button>
      </AdminTopbar>
      <div className={`${CONTENT} max-w-3xl`}>
        {status === 'error' && message && (
          <div ref={alertRef} tabIndex={-1} role="alert" className="mb-6 rounded-md border border-brand-red/50 bg-brand-red/10 px-4 py-3 text-sm">{message}</div>
        )}
        <label htmlFor="promo-title" className={`${LABEL} !mt-0`}>Title</label>
        <input id="promo-title" value={values.title} onChange={(e) => set('title', e.target.value)} maxLength={200} aria-invalid={Boolean(errors.title)} className={INPUT} placeholder="e.g. Christmas Praise Night, Dec 20" />
        {errors.title && <p role="alert" className={FIELD_ERROR}>{errors.title}</p>}

        <CoverImageField label="Poster" value={values.image} onChange={(v) => set('image', v)} error={errors.image} folder="/popups" imageEndpoint={imageEndpoint} hint="The event flyer or poster. JPG, PNG or WebP, up to 10 MB" contain />
        <span id="promo-image" tabIndex={-1} />

        <label htmlFor="promo-message" className={LABEL}>Short message (optional)</label>
        <textarea id="promo-message" rows={3} value={values.message} onChange={(e) => set('message', e.target.value)} maxLength={600} aria-invalid={Boolean(errors.message)} className={INPUT} />
        {errors.message && <p role="alert" className={FIELD_ERROR}>{errors.message}</p>}

        <div className="grid gap-x-5 sm:grid-cols-2">
          <div>
            <label htmlFor="promo-buttonText" className={LABEL}>Button text (optional)</label>
            <input id="promo-buttonText" value={values.buttonText} onChange={(e) => set('buttonText', e.target.value)} maxLength={40} placeholder="Get tickets" aria-invalid={Boolean(errors.buttonText)} className={INPUT} />
            {errors.buttonText && <p role="alert" className={FIELD_ERROR}>{errors.buttonText}</p>}
          </div>
          <div>
            <label htmlFor="promo-buttonUrl" className={LABEL}>Button link</label>
            <input id="promo-buttonUrl" value={values.buttonUrl} onChange={(e) => set('buttonUrl', e.target.value)} placeholder="/events or https://..." maxLength={2000} aria-invalid={Boolean(errors.buttonUrl)} className={INPUT} />
            {errors.buttonUrl && <p role="alert" className={FIELD_ERROR}>{errors.buttonUrl}</p>}
          </div>
          <div>
            <label htmlFor="promo-startsAt" className={LABEL}>Show from (optional)</label>
            <input id="promo-startsAt" type="date" value={values.startsAt} onChange={(e) => set('startsAt', e.target.value)} aria-invalid={Boolean(errors.startsAt)} className={INPUT} />
            {errors.startsAt && <p role="alert" className={FIELD_ERROR}>{errors.startsAt}</p>}
          </div>
          <div>
            <label htmlFor="promo-endsAt" className={LABEL}>Stop showing after (optional)</label>
            <input id="promo-endsAt" type="date" value={values.endsAt} onChange={(e) => set('endsAt', e.target.value)} aria-invalid={Boolean(errors.endsAt)} className={INPUT} />
            {errors.endsAt && <p role="alert" className={FIELD_ERROR}>{errors.endsAt}</p>}
          </div>
        </div>

        <label className="mt-6 flex items-center gap-3 text-sm">
          <input type="checkbox" checked={values.isActive} onChange={(e) => set('isActive', e.target.checked)} className="h-4 w-4 accent-brand-red" />
          Active (visitors see it)
        </label>
      </div>
    </form>
  )
}
