import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { getVisitorStats } from '@/lib/visitor-stats'

// Growlinkz reporting: aggregated, anonymous visit numbers only (no individual visits). Requires the
// header  Authorization: Bearer <GROWLINKZ_API_KEY>  (set the same random key in Vercel and Growlinkz).
export const dynamic = 'force-dynamic'

function authorized(request) {
  const key = process.env.GROWLINKZ_API_KEY
  const header = request.headers.get('authorization') ?? ''
  if (!key || key.length < 24 || !header.startsWith('Bearer ')) return false
  const a = Buffer.from(header.slice(7))
  const b = Buffer.from(key)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function GET(request) {
  if (!authorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const days = Math.min(365, Math.max(1, Number.parseInt(request.nextUrl.searchParams.get('days') ?? '30', 10) || 30))
  try {
    const stats = await getVisitorStats(days)
    return NextResponse.json({ site: 'greaterplace', ...stats }, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch (error) {
    console.error('[api/growlinkz/stats] failed:', error?.code ?? error?.name ?? 'unknown')
    return NextResponse.json({ error: 'Unavailable' }, { status: 500 })
  }
}
