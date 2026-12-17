import Link from 'next/link'
import { notFound } from 'next/navigation'
import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import PageHero from '@/components/PageHero'
import SectionHeader from '@/components/SectionHeader'
import EventCard from '@/components/EventCard'
import ImageKitImage from '@/components/ImageKitImage'
import AddToCalendar from '@/components/AddToCalendar'
import CtaBand from '@/components/CtaBand'
import { db } from '@/lib/db-cache'
import { getEvents } from '@/lib/events'
import { formatEventParts, googleCalendarUrl, mapsUrl, outlookCalendarUrl } from '@/lib/event-time'
import { isImageUrl } from '@/lib/image-url'
import { getSiteOrigin } from '@/lib/site-url'
import { SOCIAL_LINKS } from '@/lib/site'
import { buildRsvpHref } from '@/lib/whatsapp'

// One page per event: when, where, what, and how to add it to a calendar. Data comes only from the database.
export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const event = await db.event.findUnique({ where: { slug } })
  if (!event) return { title: 'Event not found - Greater Place' }
  const parts = formatEventParts(event)
  const summary = event.description.length > 160 ? `${event.description.slice(0, 157)}...` : event.description
  return {
    title: `${event.title} - Greater Place`,
    description: parts ? `${parts.long}, ${parts.timeRange}. ${event.location}. ${summary}` : summary,
    openGraph: isImageUrl(event.image) ? { images: [event.image] } : undefined,
  }
}

function Fact({ label, children }) {
  return (
    <div className="grid gap-1 border-t border-atmos-line py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-atmos-muted">{label}</dt>
      <dd className="text-lg leading-snug">{children}</dd>
    </div>
  )
}

export default async function EventPage({ params }) {
  const { slug } = await params
  const event = await db.event.findUnique({ where: { slug } })
  if (!event) notFound()

  const parts = formatEventParts(event)
  const isPast = new Date(event.endsAt ?? event.startsAt).getTime() < Date.now()
  const origin = await getSiteOrigin()
  const pageUrl = origin ? `${origin}/events/${event.slug}` : undefined
  const rsvpHref = buildRsvpHref(event)
  const paragraphs = event.description.split(/\n{2,}/).map((text) => text.trim()).filter(Boolean)

  const { upcoming } = await getEvents()
  const others = upcoming.filter((other) => other.id !== event.id).slice(0, 3)

  return (
    <>
      <SiteHeader />
      <PageAtmosphere hero />
      <main id="main" className="text-atmos">
        <PageHero
          eyebrow={isPast ? 'Past event' : 'Event'}
          title={event.title}
          breadcrumb={[{ label: 'Events', href: '/events' }, { label: event.title }]}
        >
          {parts ? `${parts.long} · ${parts.timeRange} · ${event.location}` : event.location}
        </PageHero>

        <section data-theme="light" className="py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
            {isImageUrl(event.image) && (
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <ImageKitImage
                    src={event.image}
                    alt={`${event.title} poster`}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="h-auto w-full max-w-md border border-atmos-line lg:max-w-none"
                    loading="eager"
                  />
                </div>
              </div>
            )}

            <div className={isImageUrl(event.image) ? 'lg:col-span-7' : 'lg:col-span-8'}>
              {isPast && (
                <p className="mb-8 border border-atmos-line p-5 text-atmos-muted">
                  This event has already happened.{' '}
                  <Link href="/events#upcoming" className="text-atmos underline underline-offset-4">
                    See upcoming events
                  </Link>
                  .
                </p>
              )}

              <dl className="border-b border-atmos-line">
                {parts && <Fact label="Date"><time dateTime={parts.iso}>{parts.long}</time></Fact>}
                {parts && <Fact label="Time">{parts.timeRange}</Fact>}
                <Fact label="Location">
                  {event.location}
                  <a
                    href={mapsUrl(event.location)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-atmos-muted underline underline-offset-4 hover:text-atmos"
                  >
                    View on map
                  </a>
                </Fact>
              </dl>

              {!isPast && (
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {rsvpHref && (
                    <Button variant="solidRed" href={rsvpHref} target="_blank" rel="noopener noreferrer">
                      RSVP
                    </Button>
                  )}
                  <AddToCalendar
                    googleHref={googleCalendarUrl(event, { pageUrl })}
                    outlookHref={outlookCalendarUrl(event, { pageUrl })}
                    icsHref={`/events/${event.slug}/calendar.ics`}
                  />
                  <Button variant="outline" href="/contact">
                    Ask a question
                  </Button>
                </div>
              )}

              <h2 className="mt-14 font-serif text-3xl md:text-4xl">About this event</h2>
              <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-atmos-muted">
                {paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section data-theme="light" className="border-t border-atmos-line py-16 md:py-24">
            <div className={CONTAINER}>
              <SectionHeader label="More events" accent="red" href="/events" linkLabel="All events" />
              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {others.map((other) => (
                  <EventCard key={other.id} event={other} rsvpHref={buildRsvpHref(other)} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBand
          title="Want to bring a group?"
          actions={
            <Button variant="outline" href="/contact">
              Contact Us
            </Button>
          }
        >
          We can hold seats for churches, schools and community groups. Just reach out ahead of the date.
        </CtaBand>
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
