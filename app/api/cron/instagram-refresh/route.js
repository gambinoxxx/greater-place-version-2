import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getInstagramToken } from '@/lib/social-feeds'

// Weekly (vercel.json "crons"): renew the long-lived Instagram token (valid 60 days) and store the new
// one. Vercel sends  Authorization: Bearer <CRON_SECRET>  when CRON_SECRET is set in the project.
export const dynamic = 'force-dynamic'

export async function GET(request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const token = await getInstagramToken()
  if (!token) return NextResponse.json({ ok: false, reason: 'No Instagram token configured' })
  try {
    const res = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`, { cache: 'no-store' })
    const json = await res.json()
    if (!res.ok || !json.access_token) return NextResponse.json({ ok: false, reason: 'Refresh rejected' }, { status: 502 })
    await prisma.siteSetting.upsert({
      where: { key: 'instagram_token' },
      update: { value: json.access_token },
      create: { key: 'instagram_token', value: json.access_token },
    })
    return NextResponse.json({ ok: true, expiresInDays: Math.round((json.expires_in ?? 0) / 86400) })
  } catch (error) {
    console.error('[cron/instagram-refresh] failed:', error?.name ?? 'unknown')
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
