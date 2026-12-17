import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import RevealOnScroll from '@/components/RevealOnScroll'
import ImageKitImage from '@/components/ImageKitImage'
import TeamFlipGrid from '@/components/TeamFlipGrid'
import { db } from '@/lib/db-cache'
import { isImageUrl } from '@/lib/image-url'
import { fallbackPhoto } from '@/lib/fallback-images'
import { SOCIAL_LINKS } from '@/lib/site'

export const metadata = {
  title: 'Team - Greater Place',
  description: 'The leaders who plan, rehearse and serve alongside the young people of Greater Place.',
}

// Content is Prisma-backed and must stay fresh; this also keeps `next build` independent of the database.
export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'

// Fallback description under a group's title, keyed by the exact groupName stored on TeamMember. Used
// only for a group with no TeamGroup row (rows carry their own description, edited in /admin/team).
const GROUP_NOTES = {
  'Executive and administrative leadership': 'Setting direction, keeping the books and records, and running the website.',
  'Community programs, outreach and operations': 'Planning events, finding partners and sponsors, and keeping every program running.',
  'Fellowship, worship and cultural programs': 'Leading dance, flag worship, cultural arts and member care.',
}

const CARD_GRID = 'grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3 lg:gap-6'

// Members arrive ordered by sortOrder. Groups that have a TeamGroup row come first, in the row's
// sortOrder, and use its description and photo. Groups that exist only as a groupName on members follow
// in the order they first appear, with the GROUP_NOTES fallback. Members with no groupName land in one
// unnamed group at the end, which renders as a plain grid with no heading. Groups with no members are
// not shown.
function groupMembers(members, groupRows) {
  const byName = new Map()
  for (const member of members) {
    const name = member.groupName || ''
    if (!byName.has(name)) byName.set(name, [])
    byName.get(name).push(member)
  }

  const groups = []
  for (const row of groupRows) {
    if (!byName.has(row.name)) continue
    groups.push({ name: row.name, description: row.description, image: row.image, members: byName.get(row.name) })
    byName.delete(row.name)
  }
  for (const [name, groupMembersList] of byName) {
    if (name) groups.push({ name, description: GROUP_NOTES[name] ?? null, image: null, members: groupMembersList })
  }
  if (byName.has('')) groups.push({ name: '', description: null, image: null, members: byName.get('') })
  return groups
}

export default async function TeamPage() {
  const [rows, groupRows] = await Promise.all([
    db.teamMember.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
    db.teamGroup.findMany({ orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }] }),
  ])
  const members = rows.map((member) => ({
    id: member.id,
    name: member.name,
    role: member.role,
    bio: member.bio,
    groupName: member.groupName,
    photo: isImageUrl(member.image) ? (
      <ImageKitImage
        src={member.image}
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : null,
  }))
  const groups = groupMembers(members, groupRows)

  return (
    <>
      <SiteHeader />
      <PageAtmosphere />
      <main id="main" className="text-atmos">
        <PageHero
          eyebrow="Our team"
          title="The people behind Greater Place."
          backgroundImage="/out.jpg"
          whiteText
        >
          {members.length > 0
            ? `${members.length} leaders who plan, rehearse and serve alongside our dancers.`
            : 'The leaders who plan, rehearse and serve alongside our dancers.'}
          {members.some((member) => member.bio) && (
            <span className="mt-5 block text-base text-white">
              <span className="hidden lg:[@media(hover:hover)_and_(pointer:fine)]:inline">
                Hover over a card to see what each person does.
              </span>
              <span className="lg:[@media(hover:hover)_and_(pointer:fine)]:hidden">
                Tap a card to see what each person does.
              </span>
            </span>
          )}
        </PageHero>

        <section data-theme="light" className="scroll-mt-24 py-16 md:py-24">
          <div className={CONTAINER}>
            {groups.length === 0 ? (
              <p className="border border-atmos-line p-8 text-atmos-muted">Team profiles are not listed yet.</p>
            ) : (
              groups.map((group, index) => (
                <RevealOnScroll
                  key={group.name || 'team'}
                  className={`grid gap-8 py-12 lg:grid-cols-[3fr_9fr] lg:gap-16 lg:py-20 ${index > 0 ? 'border-t border-atmos-line' : ''}`}
                >
                  {group.name ? (
                    <div className="lg:sticky lg:top-28 lg:self-start">
                      {(
                        <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden bg-brand-navy">
                          <ImageKitImage
                            src={isImageUrl(group.image) ? group.image : fallbackPhoto(group.name, group.description ?? '')}
                            alt={`The ${group.name} team`}
                            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 100vw"
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <h2 className="gp-display font-serif text-3xl leading-tight md:text-4xl">{group.name}</h2>
                      {group.description && <p className="mt-3 text-atmos-muted">{group.description}</p>}
                    </div>
                  ) : (
                    <div className="hidden lg:block" />
                  )}
                  <TeamFlipGrid members={group.members} className={CARD_GRID} />
                </RevealOnScroll>
              ))
            )}
          </div>
        </section>

        <CtaBand
          title="Want to serve with us?"
          actions={
            <>
              <Button variant="solidNavy" href="/get-involved">
                Get involved
              </Button>
              <Button variant="outline" href="/contact">
                Contact us
              </Button>
            </>
          }
        >
          Volunteers, partners and sponsors help us reach more young people.
        </CtaBand>
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
