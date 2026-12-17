import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import RevealOnScroll from '@/components/RevealOnScroll'
import SectionHeader from '@/components/SectionHeader'
import StoryTimeline from '@/components/StoryTimeline'
import TeamMemberCard from '@/components/TeamMemberCard'
import CtaBand from '@/components/CtaBand'
import { db } from '@/lib/db-cache'
import { SOCIAL_LINKS } from '@/lib/site'
import { STORY } from '@/lib/story'

// Narrative copy is fixed prose, so it is hardcoded. The only database-backed part is the board strip
// (TeamMember); the full list lives on /team.
export const metadata = {
  title: 'Our Story - Greater Place',
  description:
    'How Greater Place began and how it has grown: a faith-based dance and mentorship family empowering young people ages 8–33 through worship, culture and creative expression.',
  alternates: { canonical: '/our-story' },
}

// Team content is Prisma-backed and must stay fresh; this also keeps `next build` independent of the database.
export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'
const SECTION = 'scroll-mt-24 py-20 md:py-28'

// TeamMember has no display-order or featured field, so the first four members (createdAt order)
// fill the four-up board strip; "View the full team" links to /team.
const STRIP_SIZE = 4

// The four focus areas from the mockup's mission bands. Rendered neutral: the mockup colours them,
// but these names do not map to a category accent (docs/ui-context.md §4).
const FOCUS_AREAS = [
  { label: 'Performing Arts', image: '/gallery/photo-10.webp' },
  { label: 'Faith & Character', image: '/gallery/photo-15.webp' },
  { label: 'Leadership', image: '/gallery/photo-08.webp' },
  { label: 'Wellness', image: '/gallery/photo-04.webp' },
]

function EmptyTeamNote() {
  return <p className="mt-10 border border-atmos-line p-8 text-atmos-muted">Team profiles are not listed yet.</p>
}

export default async function OurStoryPage() {
  // createdAt is the only ordering the schema supports; id breaks ties between rows created together.
  const team = await db.teamMember.findMany({ orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] })
  const strip = team.slice(0, STRIP_SIZE)

  return (
    <>
      <SiteHeader />
      <PageAtmosphere hero />
      <main id="main" className="text-atmos">
        <section data-theme="dark" className="relative flex h-[82vh] min-h-[520px] items-end overflow-hidden text-white">
          <div aria-hidden="true" className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gallery/photo-02.webp" alt="" className="gp-kenburns h-full w-full object-cover object-[center_35%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-brand-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black/75 via-brand-black/30 to-transparent" />
          </div>
          <div className={`${CONTAINER} relative pb-16`}>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Our Story</p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] sm:text-5xl md:text-7xl">From a few girls and a dream to a growing family.</h1>
            <a href="#timeline" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold underline-offset-4 hover:underline">
              Read the story
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </a>
          </div>
        </section>

        <section data-theme="light" className="pb-10 pt-20 md:pt-24">
          <div className={CONTAINER}>
            <RevealOnScroll>
              <div aria-hidden="true" className="mb-6 h-[3px] w-[22px] bg-brand-red" />
              <div className="grid gap-12 md:grid-cols-2 md:gap-16">
                <div>
                  <h2 className="font-serif text-3xl">Our mission</h2>
                  <p className="mt-4 text-lg leading-relaxed text-atmos-muted">
                    A faith-based nonprofit that partners with churches, schools, mental health programs, shelters, group homes, and communities to empower youth and young adults ages 8–33. We help young people develop their gifts and build confidence through dance, mentorship and creative expression, and they carry that back into their communities.
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-3xl">Our vision</h2>
                  <p className="mt-4 text-lg leading-relaxed text-atmos-muted">
                    To see young people discover what&apos;s within them, develop their gifts and abilities, execute with confidence and purpose, and grow into leaders who make an impact.
                  </p>
                </div>
              </div>
              <p className="mt-16 max-w-3xl font-serif text-3xl italic leading-snug md:text-4xl">
                There&apos;s something great in you at Greater Place, waiting to be discovered.
              </p>
            </RevealOnScroll>
          </div>
        </section>

        <section id="timeline" data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Our Journey" accent="gold" />
            <h2 className="mt-8 max-w-2xl font-serif text-4xl md:text-5xl">How Greater Place grew.</h2>
            <div className="mt-16">
              <StoryTimeline chapters={STORY} />
            </div>
          </div>
        </section>

        <section data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="The Board" />
            <RevealOnScroll>
              <h2 className="mt-8 max-w-2xl font-serif text-3xl md:text-4xl">The people behind Greater Place.</h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-atmos-muted">
                Greater Place was founded by Brandy Onwuzuruike. Today she leads it with a board who look after the
                classes, the mentoring and every performance.
              </p>
              {strip.length > 0 ? (
                <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
                  {strip.map((member) => (
                    <li key={member.id}>
                      <TeamMemberCard member={member} />
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyTeamNote />
              )}
              <div className="mt-10">
                <Button variant="outline" href="/team">
                  View the full team
                </Button>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section data-theme="light" className="pb-20 md:pb-28">
          <div className={CONTAINER}>
            <RevealOnScroll>
              <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {FOCUS_AREAS.map((area) => (
                  <li key={area.label} className="group relative flex min-h-[160px] items-end overflow-hidden rounded-xl p-6 text-white md:min-h-[260px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={area.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent" />
                    <span className="relative text-xs font-bold uppercase tracking-[0.12em]">{area.label}</span>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
        </section>

        <CtaBand
          title="Every gift to Greater Place helps a young person discover their greater place."
          actions={
            <>
              <Button variant="solidRed" href="/donate">
                Give today
              </Button>
              <Button variant="outline" href="/gallery">
                See us in action
              </Button>
            </>
          }
        />
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
