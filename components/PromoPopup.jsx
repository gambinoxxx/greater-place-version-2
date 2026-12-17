'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

// Site-wide announcement (event poster) managed from /admin/popups. Each visitor sees a given pop-up
// once: closing it remembers its id and last-edit time in localStorage, so editing or replacing the
// pop-up shows it again. Never shown inside /admin or on the sign-in page.
const KEY = 'gp-popup-seen'

export default function PromoPopup({ promo }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)
  const stamp = promo ? `${promo.id}:${promo.updatedAt}` : null
  const hidden = !promo || pathname?.startsWith('/admin') || pathname?.startsWith('/sign-in')

  useEffect(() => {
    if (hidden) return undefined
    let seen = null
    try { seen = window.localStorage.getItem(KEY) } catch {}
    if (seen === stamp) return undefined
    const timer = window.setTimeout(() => setOpen(true), 1400)
    return () => window.clearTimeout(timer)
  }, [hidden, stamp])

  useEffect(() => {
    if (!open) return undefined
    lastFocus.current = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function close() {
    try { window.localStorage.setItem(KEY, stamp) } catch {}
    setOpen(false)
    lastFocus.current?.focus?.()
  }

  if (hidden || !open) return null
  const external = promo.buttonUrl && /^https?:\/\//i.test(promo.buttonUrl)

  return (
    <div className="gp-popup fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="gp-popup-title">
      <button type="button" aria-label="Close announcement" tabIndex={-1} onClick={close} className="absolute inset-0 h-full w-full cursor-default bg-brand-black/75 backdrop-blur-sm" />
      <div className="gp-popup-card relative flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-2xl bg-brand-navyDeep text-brand-ivory shadow-2xl ring-1 ring-brand-gold/40">
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-black/60 text-brand-ivory transition hover:bg-brand-gold hover:text-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="min-h-0 shrink overflow-hidden bg-brand-black">
          <img src={promo.image} alt={promo.title} className="max-h-[62vh] w-full object-contain" />
        </div>
        <div className="flex flex-col gap-3 p-5">
          <h2 id="gp-popup-title" className="font-serif text-xl leading-tight">{promo.title}</h2>
          {promo.message && <p className="text-sm leading-relaxed text-brand-ivory/75">{promo.message}</p>}
          <div className="mt-1 flex flex-wrap gap-3">
            {promo.buttonText && promo.buttonUrl && (
              <a
                href={promo.buttonUrl}
                onClick={close}
                {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand-gold px-6 text-sm font-bold text-brand-black transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                {promo.buttonText}
              </a>
            )}
            <button type="button" onClick={close} className="min-h-[44px] rounded-full px-5 text-sm text-brand-ivory/70 underline-offset-4 hover:underline">
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
