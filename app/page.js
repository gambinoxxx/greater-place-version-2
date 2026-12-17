import Link from 'next/link'
import Image from 'next/image'
import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import RevealOnScroll from '@/components/RevealOnScroll'
import SectionHeader from '@/components/SectionHeader'
import PageAtmosphere from '@/components/PageAtmosphere'
import EnergyLayer from '@/components/EnergyLayer'
import EnergyRibbon from '@/components/EnergyRibbon'
import SpinBadge from '@/components/SpinBadge'
import HomeHeroMedia from '@/components/HomeHeroMedia'
import ImageKitImage from '@/components/ImageKitImage'
import WatchDancers from '@/components/WatchDancers'
import TeamFlipGrid from '@/components/TeamFlipGrid'
import PathwayStairs from '@/components/PathwayStairs'
import InlineVideo from '@/components/InlineVideo'
import StoriesRotator from '@/components/StoriesRotator'
import SponsorMarquee from '@/components/SponsorMarquee'
import { db } from '@/lib/db-cache'
import { isImageUrl } from '@/lib/image-url'
import { IMPACT } from '@/lib/impact'
import { PATHWAY } from '@/lib/pathway'
import { getFeaturedVideos } from '@/lib/gallery'
import { SOCIAL_LINKS } from '@/lib/site'
import { TESTIMONIALS } from '@/lib/testimonials'

// Content is Prisma-backed and must stay fresh; this also keeps `next build` independent of the database.
export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'
const SECTION = 'scroll-mt-24 py-20 md:py-28'
// One type scale for every section title, so the page reads as one system. H2_LG is for short headings
// that have the full width; long sentences (Support) stay at H2 so they do not run to four lines.
const H2 = 'gp-display font-serif text-4xl leading-[1.08] md:text-5xl'
const H2_LG = `${H2} lg:text-6xl`
// Desktop columns for the impact row, by number of figures. Full class names so Tailwind generates them.
const IMPACT_COLS = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

// Local constant: Culture has no Prisma model (open decision). The only culture-related content
// in the docs is the class list in docs/implementation-roadmap.md (Phase 4), so these are used as
// captions; no descriptions until real copy or a data model exists.
const CULTURE_ITEMS = [
  { name: 'Ogene', image: '/ogene.jpg', tile: 'row-span-2 lg:[grid-column:1/4] lg:[grid-row:1/3]', crop: 'object-[50%_20%]' },
  { name: 'Liturgical Dance', image: '/liturgical.jpg', tile: 'lg:[grid-column:4/9] lg:[grid-row:1]', crop: 'object-[50%_30%]' },
  { name: 'Outreach', image: '/outreach.webp', tile: 'lg:[grid-column:4/9] lg:[grid-row:2]', crop: 'object-[50%_35%]' },
  { name: 'Drama & Skits', image: '/drama.jpg', tile: 'col-span-2 lg:col-auto lg:[grid-column:9/13] lg:[grid-row:1/3]', crop: 'object-[50%_25%]' },
]

// Hero background: cycles through these in order, photos and the one video alike. lib/site.js-style
// local constant, since (like PATHWAY and CULTURE_ITEMS above) there is no Prisma model for it.
const HERO_SLIDES = [
  { type: 'image', src: '/home-hero.webp' },
  { type: 'image', src: '/home-hero3.webp' },
  { type: 'video', src: '/homepage-hero-pro.mp4', poster: '/homepage-hero-poster.jpg' },
  { type: 'image', src: '/home-hero2.webp' },
]

export default async function Home() {
  const [programs, team, sponsors, featuredVideos] = await Promise.all([
    db.program.findMany({ orderBy: { createdAt: 'asc' } }),
    db.teamMember.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
    db.sponsor.findMany({ orderBy: { createdAt: 'asc' } }),
    getFeaturedVideos(2),
  ])

  // First four by sortOrder; the full list lives on /team. Photos are rendered here (ImageKitImage is
  // server-only) and handed to the client card grid as nodes.
  const featuredTeam = team.slice(0, 4).map((member) => ({
    id: member.id,
    name: member.name,
    role: member.role,
    bio: member.bio,
    photo: isImageUrl(member.image) ? (
      <ImageKitImage
        src={member.image}
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : null,
  }))


  return (
    <>
      <SiteHeader />
      <PageAtmosphere />
      <EnergyLayer />
      <main id="main" className="text-atmos">
        <section data-theme="dark" className="gp-stage relative overflow-hidden">
          <HomeHeroMedia slides={HERO_SLIDES} />
          <div className={`${CONTAINER} relative pb-20 pt-32 md:pb-28 md:pt-44`}>
            <h1 className="gp-display gp-display-xl max-w-[7em] break-words font-serif leading-none [font-size:clamp(3rem,6.6vw,6.2rem)]">
              {['A', 'greater', 'place', 'to', 'move,', 'grow', '&', 'lead.'].map((word, i) => (
                <span key={i}>
                  <span className="gp-rise-word" style={{ animationDelay: `${150 + i * 90}ms` }}>{word}</span>{' '}
                </span>
              ))}
            </h1>
            <p className="gp-fade-up mt-7 max-w-md text-lg leading-relaxed text-atmos-muted md:text-xl" style={{ animationDelay: '900ms' }}>
              There&apos;s something great in you at Greater Place, waiting to be discovered.
            </p>
            <div className="gp-fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: '1100ms' }}>
              <Button variant="solidRed" href="/get-involved">
                Get Involved
              </Button>
              <Button variant="outline" href="/programs">
                Explore programs
              </Button>
            </div>
          </div>
          <SpinBadge />
        </section>

        <section data-theme="dark" aria-hidden="true"><EnergyRibbon /></section>

        <section id="our-story" data-theme="dark" className="scroll-mt-24">
          <div className="grid lg:grid-cols-2">
            <div className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ourstory1.webp"
                alt=""
                className="gp-parallax min-h-[360px] w-full border-0 object-cover lg:h-full lg:min-h-[640px]"
              />
            </div>
            <RevealOnScroll className="px-5 py-20 md:px-12 md:py-28 lg:px-16">
              <div className="lg:max-w-xl">
                <SectionHeader label="Our Story" />
                <h2 className={`${H2} mt-10`}>
                  We use dance to build confidence, faith and leadership.
                </h2>
                <p className="mt-8 text-lg leading-relaxed text-atmos-muted">
                  We help young people develop their gifts and build confidence through dance, mentorship and creative expression, and they carry that back into their communities.
                </p>
                <dl className="mt-10 border-b border-atmos-line">
                  <div className="grid gap-1 border-t border-atmos-line py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                    <dt className="text-sm font-bold">Who we are</dt>
                    <dd className="leading-relaxed text-atmos-muted">
                      A faith-based nonprofit serving youth and young adults ages 8–33
                    </dd>
                  </div>
                  <div className="grid gap-1 border-t border-atmos-line py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                    <dt className="text-sm font-bold">Who we partner with</dt>
                    <dd className="leading-relaxed text-atmos-muted">
                      Churches, schools, mental health programs, shelters, group homes and communities
                    </dd>
                  </div>
                  <div className="grid gap-1 border-t border-atmos-line py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                    <dt className="text-sm font-bold">Our vision</dt>
                    <dd className="leading-relaxed text-atmos-muted">
                      To see young people discover what&apos;s within them, develop their gifts and abilities, execute with confidence and purpose, and grow into leaders who make an impact.
                    </dd>
                  </div>
                </dl>
                <Link
                  href="/our-story"
                  className="mt-8 inline-block font-bold underline decoration-brand-gold decoration-2 underline-offset-[6px] hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                >
                  Read our story
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {IMPACT.length > 0 && (
          <section aria-label="Our impact" data-theme="dark" className="border-t border-atmos-line py-12 md:py-16">
            <dl className={`${CONTAINER} grid grid-cols-2 gap-x-6 gap-y-10 ${IMPACT_COLS[Math.min(IMPACT.length, 4)]}`}>
              {IMPACT.map((item) => (
                <div key={item.label} className="flex flex-col gap-3 border-l-2 border-brand-gold pl-5">
                  <dt className="text-sm leading-snug text-atmos-muted">{item.label}</dt>
                  <dd className="gp-display order-first font-serif text-4xl leading-none md:text-5xl">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section id="performances" data-theme="light" className={`${SECTION} overflow-hidden`}>
          <div className={CONTAINER}>
            <SectionHeader label="Performances" accent="red" href="/gallery" linkLabel="View the gallery" />
            <RevealOnScroll>
              <div className="mt-8 grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
                <div>
                  <h2 className={H2_LG}>Watch our dancers.</h2>
                  <p className="mt-6 max-w-sm text-lg leading-relaxed text-atmos-muted">
                    Short clips from recent performances. Tap a video to play it with sound.
                  </p>
                  <div className="mt-10 border-t border-atmos-line pt-6">
                    <p className="max-w-md text-atmos-muted">
                      Want us to dance at your wedding, church service or community event?
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button variant="outline" href="/contact?reason=Book%20an%20Event">
                        Book an event
                      </Button>
                      <Button variant="text" href="/gallery">
                        See more videos &amp; photos
                      </Button>
                    </div>
                  </div>
                </div>
                <WatchDancers videos={featuredVideos} />
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section id="training" data-theme="light" className={`${SECTION} relative overflow-hidden`}>
          <div className={CONTAINER}>
            <SectionHeader label="Pathway & Training" accent="gold" href="/programs#pathway" linkLabel="Explore training" />
            <PathwayStairs stages={PATHWAY}>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Every dancer starts at the first step.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-atmos-muted">
                No audition needed to begin. Four stages of growth, from discovering what&apos;s within you to
                leading others.
              </p>
              <Button variant="solidNavy" href="/programs#pathway" className="mt-8">
                Explore training
              </Button>
            </PathwayStairs>
            <div className="mt-16 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">Inside a practice</p>
                <p className="mt-3 font-serif text-3xl leading-tight md:text-4xl">This is what Stage One looks like.</p>
                <p className="mt-4 max-w-md text-atmos-muted">From learning the steps in the rehearsal room to dancing them on stage: watch a routine come together.</p>
              </div>
              <InlineVideo src="/gallery/practice-to-performance.mp4" poster="/gallery/practice-to-performance-poster.webp" title="From the rehearsal room to the stage" className="aspect-video" />
            </div>
          </div>
        </section>

        <section id="programs" data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Programs" accent="purple" href="/programs" linkLabel="All programs" />
            <RevealOnScroll>
              <h2 className={`${H2_LG} mt-8`}>Arts, faith &amp; community</h2>
              {programs.length > 0 && (
                <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-14">
                  {programs.map((program) => (
                    <li key={program.id} data-lit="">
                      {/* The whole pillar is one link: one tab stop and a large target, instead of a title
                          link and a "Learn more" link going to the same place. */}
                      <Link
                        href={`/programs#${program.slug}`}
                        className="group block h-full border-t-[3px] border-brand-gold pt-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                      >
                        <h3 className="font-serif text-2xl leading-tight underline-offset-4 group-hover:underline">{program.title}</h3>
                        <p className="mt-3 line-clamp-3 leading-relaxed text-atmos-muted">{program.description}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold">
                          Learn more
                          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <ul id="culture" className="mt-16 grid scroll-mt-24 auto-rows-[220px] grid-cols-2 gap-2.5 md:mt-20 lg:auto-rows-[280px] lg:grid-cols-12 lg:gap-3.5">
                {CULTURE_ITEMS.map((item) => (
                  <li key={item.name} data-lit="ring" className={`relative overflow-hidden bg-brand-navy ${item.tile}`}>
                    <figure className="h-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt="" loading="lazy" className={`gp-parallax absolute inset-0 h-full w-full object-cover ${item.crop}`} />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
                      <figcaption className="absolute bottom-4 left-4 right-4 font-serif text-xl text-brand-ivory lg:text-2xl">
                        {item.name}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <div className="mt-12 flex flex-wrap gap-4">
                <Button variant="solidNavy" href="/programs">
                  Explore programs
                </Button>
                <Button variant="outline" href="/gallery">
                  Watch the gallery
                </Button>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section id="support" data-theme="light" className={`${SECTION} bg-atmos-tint`}>
          <div className={CONTAINER}>
            <SectionHeader label="Support Greater Place" href="/donate" linkLabel="Ways to give" />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <RevealOnScroll>
                  <h2 className={H2}>
                    Help a young dancer grow.
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-atmos-muted">
                    Your gift pays for training, costumes and time on stage for young people ages 8 to 33.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <Button variant="solidRed" href="/donate">
                      Donate
                    </Button>
                    <Button variant="outline" href="/get-involved#partner">
                      Partner With Us
                    </Button>
                    <Button variant="outline" href="/get-involved#volunteer">
                      Volunteer
                    </Button>
                  </div>
                </RevealOnScroll>
              </div>

              <div className="lg:col-span-5">
                <RevealOnScroll>
                  <div className="relative mx-auto w-full max-w-[320px] md:mx-0 md:ml-auto md:max-w-[420px]" style={{ aspectRatio: '900 / 1035' }}>
                    {/* floor shadow */}
                    <div aria-hidden="true" className="absolute z-0 rounded-[50%]" style={{ right: '21%', bottom: '-5%', width: '69%', height: '6%', background: 'radial-gradient(closest-side, rgba(16,24,38,.35), rgba(16,24,38,0))' }} />
                    {/* gold disc */}
                    <div aria-hidden="true" className="absolute z-[1] rounded-full" style={{ right: '15%', bottom: '8%', width: '84%', aspectRatio: '1 / 1', background: 'radial-gradient(circle at 35% 30%, #F0C060, #D9A441 60%, #B98424)' }} />
                    {/* dancer */}
                    <Image
                      src="/images/donate-dancer-cutout.webp"
                      alt="A dancer in a white dress leaping mid-air"
                      width={900}
                      height={1035}
                      sizes="(min-width:1024px) 420px, 70vw"
                      className="relative z-10 block h-auto w-full"
                      style={{ filter: 'drop-shadow(0 18px 22px rgba(16,24,38,.22))' }}
                    />
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {sponsors.length > 0 && (
          <section id="supporters" data-theme="light" className="scroll-mt-24 py-14 md:py-16">
            <div className={CONTAINER}>
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">Supported by</p>
              <RevealOnScroll className="mt-8">
                <SponsorMarquee sponsors={sponsors} />
              </RevealOnScroll>
            </div>
          </section>
        )}

        {team.length > 0 && (
          <section id="team" data-theme="light" className={SECTION}>
            <div className={CONTAINER}>
              <SectionHeader label="Team" href="/team" linkLabel="Full Team" />
              <RevealOnScroll>
                <h2 className={`${H2_LG} mt-8 max-w-3xl`}>
                  The people behind Greater Place.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-atmos-muted">
                  {team.length} leaders who plan, rehearse and serve alongside our dancers.
                </p>
                <TeamFlipGrid
                  members={featuredTeam}
                  className="mt-12 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-6"
                />
                <div className="mt-12">
                  <Button variant="solidNavy" href="/team">
                    Meet the full team
                  </Button>
                </div>
              </RevealOnScroll>
            </div>
          </section>
        )}

        <section id="stories" data-theme="dark" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Stories of Change" accent="blue" href="/blog" linkLabel="More stories" />
            <RevealOnScroll>
              <h2 className={`${H2} mt-8`}>Real stories, in their own words.</h2>
              <StoriesRotator stories={TESTIMONIALS} />
            </RevealOnScroll>
          </div>
        </section>
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
