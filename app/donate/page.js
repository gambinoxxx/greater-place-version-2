import Link from 'next/link'
import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import RevealOnScroll from '@/components/RevealOnScroll'
import SectionHeader from '@/components/SectionHeader'
import PageHero from '@/components/PageHero'
import GiveButton from '@/components/GiveButton'
import QuickGive from '@/components/QuickGive'
import CountUp from '@/components/CountUp'
import WatchDancers from '@/components/WatchDancers'
import { getFeaturedVideos } from '@/lib/gallery'
import SponsorMarquee from '@/components/SponsorMarquee'
import { db } from '@/lib/db-cache'
import { SOCIAL_LINKS } from '@/lib/site'

// Copy is from docs/design-references/donate.html and is fixed prose, so it is hardcoded (like
// /contact, /our-story and /get-involved). No payment processor is connected: the "give" buttons
// expand into an amount card that opens Cash App (components/GiveButton.jsx). The cashtag is a
// constant, so this page reads no env var; it is Prisma-backed now (the sponsors marquee), so it
// is dynamic like every other Prisma-backed page here, not statically rendered.
export const metadata = {
  title: 'Donate - Greater Place',
  description:
    'Support Greater Place: your gift helps young people ages 8–33 train, perform and grow in faith through dance. Give once or monthly with Cash App.',
  alternates: { canonical: '/donate' },
}

export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'
const SECTION = 'scroll-mt-24 py-20 md:py-28'

// Only facts Greater Place can stand behind. Add more (dancers served, performances a year) once
// Brandy confirms the real numbers. `to` counts up when the row scrolls into view.
const STATS = [
  { to: 3, suffix: '+', label: 'Years serving our community' },
  { prefix: '', text: '8–33', label: 'Ages we welcome' },
  { to: 4, label: 'Stages on the Pathway' },
  { text: 'Weekly', label: 'Rehearsal, devotion and mentoring' },
]

// What gifts pay for. No percentages until Greater Place publishes its real breakdown.
const ALLOCATION = [
  { label: 'Training & Instruction', note: 'Studio time, rehearsals and teaching', icon: 'M4 19h16M6 15l3-8 3 5 3-3 3 6' },
  { label: 'Costumes & Flags', note: 'Worship garments, cultural attire and dance flags', icon: 'M6 3l6 4 6-4v18H6z' },
  { label: 'Performances', note: 'Travel, venues and staging for churches and community events', icon: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.7 19.4l1.2-6L3.4 9.3l6-.7z' },
  { label: 'Mentoring & Care', note: 'Devotion, character mentoring and support for every dancer', icon: 'M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 9.5 7c-2.5 4.5-9.5 9-9.5 9z' },
]

const OTHER_WAYS = [
  {
    title: 'Partner With Us',
    description:
      'Sponsorships, school partnerships and in-kind support help without a cash gift.',
    href: '/get-involved#partner',
    cta: 'Explore Partnership',
  },
  {
    title: 'Volunteer',
    description: 'Help at rehearsals, crew an event or mentor a dancer.',
    href: '/get-involved#volunteer',
    cta: 'See Volunteer Roles',
  },
]

function GiveCard({ tag, title, description, amounts, children }) {
  return (
    <li className="flex flex-col items-start border border-atmos-line bg-atmos-card p-8">
      <span className="inline-block bg-atmos px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-atmos-inverse">
        {tag}
      </span>
      <h3 className="mt-5 font-serif text-2xl">{title}</h3>
      <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-atmos-card-muted">{description}</p>
      <p className="mb-4 text-xs text-atmos-card-muted">{amounts}</p>
      {children}
    </li>
  )
}

export default async function DonatePage() {
  const [sponsors, videos] = await Promise.all([db.sponsor.findMany({ orderBy: { createdAt: 'asc' } }), getFeaturedVideos(2)])

  return (
    <>
      <SiteHeader />
      <PageAtmosphere hero />
      <main id="main" className="text-atmos">
        {/* No photo here: a soft gold glow on the dark hero keeps the give card the focus. */}
        <div className="bg-[radial-gradient(ellipse_at_80%_45%,rgba(217,164,65,0.22),transparent_60%)]">
        <PageHero
          eyebrow="Give"
          title="Fuel the next performance."
          aside={<QuickGive />}
          actions={
            <>
              <Button variant="solidRed" href="#give">
                Give Now
              </Button>
              <Button variant="outline" href="#where-it-goes">
                See Where It Goes
              </Button>
            </>
          }
        >
          Every gift helps a young person train, perform and grow in faith: a season of rehearsals, a costume, a
          stage to stand on. Give once, or give monthly.
        </PageHero>
        </div>

        <section data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="The Impact So Far" />
            <RevealOnScroll
              as="dl"
              className="mt-10 grid grid-cols-2 gap-px border border-atmos-line bg-atmos-line lg:grid-cols-4"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse bg-atmos-card px-6 py-8">
                  <dt className="mt-3 text-xs tracking-[0.06em] text-atmos-card-muted">{stat.label}</dt>
                  <dd className="font-serif text-4xl leading-none text-brand-gold md:text-5xl">
                    {stat.to !== undefined ? <CountUp to={stat.to} suffix={stat.suffix} /> : stat.text}
                  </dd>
                </div>
              ))}
            </RevealOnScroll>
          </div>
        </section>

        {videos.length > 0 && (
          <section data-theme="light" className={`${SECTION} overflow-hidden`}>
            <div className={CONTAINER}>
              <SectionHeader label="What Your Gift Makes Possible" accent="gold" href="/gallery" linkLabel="See the gallery" />
              <RevealOnScroll>
                <div className="mt-8 grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
                  <div>
                    <h2 className="font-serif text-4xl md:text-5xl">This is where it goes.</h2>
                    <p className="mt-6 max-w-sm text-lg leading-relaxed text-atmos-muted">
                      Young people discovering their gifts, standing on a stage and worshipping with everything they
                      have. Tap a video to watch.
                    </p>
                    <div className="mt-8">
                      <Button variant="solidRed" href="#give">Give now</Button>
                    </div>
                  </div>
                  <WatchDancers videos={videos} />
                </div>
              </RevealOnScroll>
            </div>
          </section>
        )}

        {sponsors.length > 0 && (
          <section data-theme="light" className="py-14 md:py-16">
            <div className={CONTAINER}>
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">Supported by</p>
              <RevealOnScroll className="mt-8">
                <SponsorMarquee sponsors={sponsors} />
              </RevealOnScroll>
            </div>
          </section>
        )}

        <section id="give" data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Ways To Give" />
            <RevealOnScroll>
              <h2 className="mt-8 max-w-2xl font-serif text-4xl md:text-5xl">Choose the gift that fits.</h2>
              <ul className="mt-10 grid gap-6 lg:grid-cols-3">
                <GiveCard
                  tag="One-Time"
                  title="Make a Gift"
                  description="Give any amount once. It goes to training, costumes and performances this season."
                  amounts="Suggested: $25 · $75 · $150 · Other"
                >
                  <GiveButton ctaLabel="Give Once" suggestedAmounts={[25, 75, 150]} />
                </GiveCard>
                <GiveCard
                  tag="Monthly"
                  title="Become a Sustainer"
                  description="Monthly gifts let us plan a whole season ahead."
                  amounts="Suggested: $10/mo · $25/mo · $50/mo"
                >
                  <GiveButton
                    ctaLabel="Give Monthly"
                    buttonVariant="outline"
                    suggestedAmounts={[10, 25, 50]}
                    note="Cash App sends this as a single payment. Give again each month, or contact us about setting up a recurring gift."
                  />
                </GiveCard>
                <GiveCard
                  tag="Sponsorship"
                  title="Sponsor a Dancer"
                  description="Cover one young person's training, shoes and travel for a season."
                  amounts="Talk to us about what a season includes"
                >
                  <Button variant="outline" href="/contact">
                    Ask About Sponsorship
                  </Button>
                </GiveCard>
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-atmos-muted">
                Every &ldquo;Give&rdquo; button opens Cash App in a new tab with your amount pre-filled. Prefer to give
                another way?{' '}
                <Link href="/contact" className="underline underline-offset-4 hover:no-underline">
                  Contact us
                </Link>{' '}
                and we&apos;ll help you give directly.
              </p>
            </RevealOnScroll>
          </div>
        </section>

        <section id="where-it-goes" data-theme="light" className={`relative overflow-hidden ${SECTION}`}>
          {/* Brand colour instead of a photo: warm ivory with a gold glow, so the cards read cleanly. */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-ivory bg-[radial-gradient(circle_at_15%_20%,rgba(217,164,65,0.25),transparent_55%)]" />
          <div className={CONTAINER}>
            <RevealOnScroll className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeader label="Where It Goes" />
                <h2 className="mt-8 font-serif text-4xl md:text-5xl">Every dollar has a job.</h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-atmos-muted">
                  Gifts go straight to the young people we serve: their training, their costumes and their moments on
                  stage.
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {ALLOCATION.map((item) => (
                  <li key={item.label} className="group rounded-2xl bg-atmos-card p-6 shadow-sm ring-1 ring-atmos-line transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
                    <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold transition group-hover:bg-brand-gold group-hover:text-brand-black">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d={item.icon} /></svg>
                    </span>
                    <span className="mt-4 block font-serif text-xl">{item.label}</span>
                    <span className="mt-1 block text-sm text-atmos-muted">{item.note}</span>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
        </section>

        <section data-theme="dark" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Not Ready To Give?" />
            <RevealOnScroll>
              <h2 className="mt-8 max-w-3xl font-serif text-3xl md:text-4xl">
                There&apos;s more than one way to support Greater Place.
              </h2>
              <ul className="mt-10 grid gap-6 md:grid-cols-2">
                {OTHER_WAYS.map((way) => (
                  <li
                    key={way.title}
                    className="flex flex-col items-start border border-atmos-line p-8 transition-colors hover:bg-atmos-tint"
                  >
                    <h3 className="font-serif text-2xl">{way.title}</h3>
                    <p className="mb-6 mt-2 text-sm leading-relaxed text-atmos-muted">{way.description}</p>
                    <Button variant="outline" href={way.href} className="mt-auto">
                      {way.cta}
                    </Button>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
        </section>

        {/* The mockup's own band rather than components/CtaBand.jsx: it is dark and needs a trust note below the buttons. */}
        <section
          data-theme="dark"
          className="bg-[radial-gradient(circle_at_30%_30%,rgba(217,164,65,0.16),transparent_65%)] py-20 text-center md:py-28"
        >
          <RevealOnScroll className={CONTAINER}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">Ready?</p>
            <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl md:text-5xl">
              Help a dancer take the stage.
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-atmos-muted">
              Every gift goes to training, costumes and time on stage.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button variant="solidRed" href="#give">
                Give Now
              </Button>
              <Button variant="outline" href="/contact">
                Talk to Someone First
              </Button>
            </div>
            <p className="mt-6 text-xs text-atmos-muted">
              Need a receipt for your gift?{' '}
              <Link href="/contact" className="underline underline-offset-4">Contact us</Link> and we&apos;ll send one.
            </p>
          </RevealOnScroll>
        </section>
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
