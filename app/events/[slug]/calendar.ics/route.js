import { db } from '@/lib/db-cache'
import { buildIcs } from '@/lib/event-time'
import { getSiteOrigin } from '@/lib/site-url'

// GET /events/<slug>/calendar.ics: a one-event calendar file for "Add to calendar".
export const dynamic = 'force-dynamic'

export async function GET(_request, { params }) {
  const { slug } = await params
  const event = await db.event.findUnique({ where: { slug } })
  if (!event) return new Response('Event not found.', { status: 404 })
  const origin = await getSiteOrigin()
  const body = buildIcs(event, { pageUrl: origin ? `${origin}/events/${event.slug}` : undefined })
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${event.slug}.ics"`,
      'Cache-Control': 'no-store',
    },
  })
}
