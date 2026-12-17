import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// Anonymous page-view counter (see /privacy). Stores only: the path, the referring site's host, phone
// or desktop, and the country from Vercel's edge header. No IP address, user agent string or cookie.
export const dynamic = 'force-dynamic'

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse/i

export async function POST(request) {
  try {
    const ua = request.headers.get('user-agent') ?? ''
    if (!ua || BOT.test(ua)) return new NextResponse(null, { status: 204 })
    const site = request.headers.get('sec-fetch-site')
    if (site && site !== 'same-origin') return new NextResponse(null, { status: 204 })

    const text = (await request.text()).slice(0, 2000)
    let body = {}
    try { body = JSON.parse(text) } catch { return new NextResponse(null, { status: 204 }) }

    const path = typeof body.path === 'string' ? body.path.split('?')[0].slice(0, 200) : ''
    if (!path.startsWith('/') || path.startsWith('/admin') || path.startsWith('/api') || path.startsWith('/sign-in')) {
      return new NextResponse(null, { status: 204 })
    }
    let referrer = null
    if (typeof body.ref === 'string' && body.ref) {
      try {
        const host = new URL(body.ref).hostname.replace(/^www\./, '')
        if (host && host !== request.nextUrl.hostname.replace(/^www\./, '')) referrer = host.slice(0, 100)
      } catch {}
    }
    const device = /mobile|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop'
    const country = (request.headers.get('x-vercel-ip-country') ?? '').slice(0, 2) || null

    await prisma.pageView.create({ data: { path, referrer, device, country } })
  } catch (error) {
    console.error('[api/track] failed:', error?.code ?? error?.name ?? 'unknown')
  }
  return new NextResponse(null, { status: 204 })
}
