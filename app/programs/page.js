import Link from 'next/link'
import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import RevealOnScroll from '@/components/RevealOnScroll'
import SectionHeader from '@/components/SectionHeader'
import ProgramCard from '@/components/ProgramCard'
import PageHero from '@/components/PageHero'
import PathwayExplorer from '@/components/PathwayExplorer'
import BlogTeaser from '@/components/BlogTeaser'
import FaqAccordion from '@/components/FaqAccordion'
import CtaBand from '@/components/CtaBand'
import { db } from '@/lib/db-cache'
import { PATHWAY } from '@/lib/pathway'
import { SOCIAL_LINKS } from '@/lib/site'
import { buildEnrollHref } from '@/lib/whatsapp'

export const metadata = {
  title: 'Programs & Training - Greater Place',
  description:
    "Dance training, faith, leadership and culture for ages 8–33. Follow the four-stage Greater Place Pathway: Discover, Develop, Execute, Lead.",
  alternates: { canonical: '/programs' },
}

// Content is Prisma-backed and must stay fresh; this also keeps `next build` independent of the database.
export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'
const SECTION = 'scroll-mt-24 py-20 md:py-28'

export default async function ProgramsPage() {
  const [programs, classes, posts] = await Promise.all([
    db.program.findMany({ orderBy: { createdAt: 'asc' } }),
    db.class.findMany({ orderBy: { createdAt: 'asc' } }),
    db.post.findMany({ where: { isPublished: true }, orderBy: { publishedAt: 'desc' }, take: 3 }),
  ])

  const enrollHref = buildEnrollHref()
  // FAQ copy is verbatim from docs/design-references/programs.html; the WhatsApp number is never hardcoded.
  const faq = [
    {
      question: 'What age groups do you accept?',
      answer:
        'Greater Place welcomes dancers ages 8 through 33, grouped by Pathway stage rather than strictly by age, so placement depends on experience as much as it does age.',
    },
    {
      question: 'Do dancers need prior experience?',
      answer:
        'No. Stage One (Discover) is built for first-time dancers. Everyone starts there regardless of background and moves through the Pathway at their own pace.',
    },
    {
      question: 'Is faith participation required to join?',
      answer:
        'Greater Place is a faith-rooted program and devotion is part of every rehearsal, but dancers of any background are welcome to train with us.',
    },
    {
      question: 'How long does it take to move between stages?',
      answer:
        'It depends on the dancer: most spend two to three terms in Discover and Develop before moving on, but progression is based on readiness, not a fixed calendar.',
    },
    {
      question: 'Is there an audition to join?',
      answer:
        'No audition is required to start at Discover. Placement above Stage One is assessed by our instructors during the first few classes.',
    },
    {
      question: 'How do I enroll?',
      answer: (
        <>
          Reach out on{' '}
          {enrollHref ? (
            <a href={enrollHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              WhatsApp
            </a>
          ) : (
            'WhatsApp'
          )}{' '}
          or through our{' '}
          <Link href="/contact" className="underline underline-offset-4">
            contact page
          </Link>{' '}
          and we&apos;ll walk you through placement and the next intake date.
        </>
      ),
    },
  ]

  return (
    <>
      <SiteHeader />
      <PageAtmosphere hero />
      <main id="main" className="text-atmos">
        <PageHero
          eyebrow="Programs & Training"
          title="Discover. Develop. Execute. Lead."
          backgroundImage="/gallery/photo-12.webp"
          backgroundImageClassName="object-[center_25%]"
          whiteText
          actions={
            <>
              <Button variant="solidRed" href="/contact">
                Enroll Now
              </Button>
              <Button variant="outline" href="#pathway">
                See the Pathway
              </Button>
            </>
          }
        >
          At Greater Place, we help young people discover what&apos;s within them, develop their gifts and abilities,
          execute with confidence and purpose, and grow into leaders who make an impact.
        </PageHero>

        <section id="pathway" data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="The Pathway" accent="gold" />
            <RevealOnScroll>
              <h2 className="mt-8 font-serif text-4xl md:text-5xl">Four stages of growth.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-atmos-muted">
                From a dancer&apos;s very first class to a leadership role. Everyone moves through the same four
                stages, at their own pace, building technique, character and confidence. Tap a stage to explore it.
              </p>
              <div className="mt-14">
                <PathwayExplorer stages={PATHWAY} />
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section id="programs" data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Programs" />
            <RevealOnScroll>
              <h2 className="mt-8 font-serif text-4xl md:text-5xl">Faith, leadership &amp; wellness</h2>
              {programs.length > 0 ? (
                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {programs.map((program) => (
                    <ProgramCard
                      key={program.id}
                      program={program}
                      href="/contact"
                      ctaLabel="Ask about this program"
                      expanded
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-12 border border-atmos-line p-8 text-atmos-muted">No programs are listed right now.</p>
              )}
            </RevealOnScroll>
          </div>
        </section>

        <section id="culture" data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Culture" accent="purple" href="/gallery" linkLabel="Watch in the gallery" />
            <RevealOnScroll>
              <h2 className="mt-8 font-serif text-4xl md:text-5xl">Movement &amp; Culture</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-atmos-muted">
                Igbo cultural dance like Ogene and Egwu, alongside the worship dance we bring to church.
              </p>
              {classes.length > 0 ? (
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {classes.map((item) => (
                    <ProgramCard key={item.id} program={item} href="/contact" ctaLabel="Ask about this class" />
                  ))}
                </div>
              ) : (
                <p className="mt-12 border border-atmos-line p-8 text-atmos-muted">No classes are listed right now.</p>
              )}
              <div className="mt-12">
                <Button variant="outline" href="/gallery">
                  See it in the gallery
                </Button>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <BlogTeaser posts={posts} />

        <section data-theme="light" className={SECTION}>
          <div className={CONTAINER}>
            <SectionHeader label="Good to Know" />
            <RevealOnScroll className="mt-10">
              <FaqAccordion items={faq} />
            </RevealOnScroll>
          </div>
        </section>

        <CtaBand
          title="Ready to start the Pathway?"
          actions={
            <>
              <Button variant="solidRed" href="/contact">
                Enroll Now
              </Button>
              <Button variant="outline" href="/events">
                See Upcoming Events
              </Button>
            </>
          }
        >
          Enrollment for the 2027 season is open now. Reach out and we&apos;ll help you find the right stage to begin.
        </CtaBand>
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
