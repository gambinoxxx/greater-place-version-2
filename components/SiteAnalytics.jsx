'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Sends one anonymous page view per page (see /api/track and /privacy). Skips /admin.
export default function SiteAnalytics() {
  const pathname = usePathname()
  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/sign-in')) return
    if (navigator.doNotTrack === '1' || window.globalPrivacyControl) return
    const body = JSON.stringify({ path: pathname, ref: document.referrer || '' })
    try {
      if (!navigator.sendBeacon?.('/api/track', new Blob([body], { type: 'application/json' }))) {
        fetch('/api/track', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {})
      }
    } catch {}
  }, [pathname])
  return null
}
