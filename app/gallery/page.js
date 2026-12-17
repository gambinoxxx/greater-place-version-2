import Button from '@mui/material/Button'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PageAtmosphere from '@/components/PageAtmosphere'
import PageHero from '@/components/PageHero'
import SectionHeader from '@/components/SectionHeader'
import GalleryGrid from '@/components/GalleryGrid'
import { getGalleryItems } from '@/lib/gallery'
import { SOCIAL_LINKS, YOUTUBE_URL, INSTAGRAM_URL } from '@/lib/site'
import { getYouTubeVideos, getInstagramPosts } from '@/lib/social-feeds'
import { YouTubeFeed, InstagramFeed } from '@/components/SocialFeeds'

export const metadata = {
  title: 'Gallery - Greater Place',
  description:
    'Photos and videos of Greater Place dancers: worship flags, Igbo cultural dance, rehearsals and live performances at churches, weddings and community events.',
  alternates: { canonical: '/gallery' },
}

// Items come from /admin/gallery (cached, see lib/db-cache.js).
export const dynamic = 'force-dynamic'

const CONTAINER = 'mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12'

export default async function GalleryPage() {
  const [items, youtube, instagram] = await Promise.all([getGalleryItems(), getYouTubeVideos(9), getInstagramPosts(12)])
  const videoCount = items.filter((i) => i.kind !== 'photo').length
  const photoCount = items.length - videoCount

  return (
    <>
      <SiteHeader />
      <PageAtmosphere hero />
      <main id="main" className="text-atmos">
        <PageHero
          eyebrow="Gallery"
          title="Moments of worship, culture & joy."
          backgroundImage="/gallery/photo-14.webp"
          backgroundImageClassName="object-[center_30%]"
          whiteText
          actions={
            <>
              <Button variant="solidRed" href="/contact?reason=Book%20an%20Event">
                Book us for your event
              </Button>
              <Button variant="outline" href="/events">
                Upcoming events
              </Button>
            </>
          }
        >
          {videoCount} videos and {photoCount} photos from our rehearsals, ministry and performances. Tap any one to watch it
          full screen.
        </PageHero>

        {(youtube.length > 0 || instagram.length > 0) && (
          <nav aria-label="Gallery sections" data-theme="light" className="pt-10">
            <div className={`${CONTAINER} flex flex-wrap gap-2`}>
              <a href="#ours" className="rounded-full border border-atmos-line px-5 py-2.5 text-sm font-semibold hover:border-brand-gold">Our videos &amp; photos</a>
              {youtube.length > 0 && <a href="#youtube" className="rounded-full border border-atmos-line px-5 py-2.5 text-sm font-semibold hover:border-brand-gold">YouTube</a>}
              {instagram.length > 0 && <a href="#instagram" className="rounded-full border border-atmos-line px-5 py-2.5 text-sm font-semibold hover:border-brand-gold">Instagram</a>}
            </div>
          </nav>
        )}

        <section id="ours" data-theme="light" className="scroll-mt-24 py-16 md:py-24">
          <div className={CONTAINER}>
            <SectionHeader label="Watch & browse" accent="gold" />
            <div className="mt-8">
              <GalleryGrid items={items} />
            </div>
          </div>
        </section>
        {youtube.length > 0 && (
          <section id="youtube" data-theme="light" className="scroll-mt-24 py-16 md:py-24">
            <div className={CONTAINER}>
              <SectionHeader label="Latest on YouTube" accent="red" href={YOUTUBE_URL || undefined} linkLabel={YOUTUBE_URL ? 'Visit the channel' : undefined} />
              <h2 className="mb-10 mt-8 font-serif text-4xl md:text-5xl">Music, dances &amp; Greater Place Kids TV.</h2>
              <YouTubeFeed videos={youtube} channelUrl={YOUTUBE_URL} />
            </div>
          </section>
        )}

        {instagram.length > 0 && (
          <section id="instagram" data-theme="light" className="scroll-mt-24 py-16 md:py-24">
            <div className={CONTAINER}>
              <SectionHeader label="On Instagram" accent="purple" href={INSTAGRAM_URL || undefined} linkLabel={INSTAGRAM_URL ? 'Follow us' : undefined} />
              <h2 className="mb-10 mt-8 font-serif text-4xl md:text-5xl">Behind the scenes, every week.</h2>
              <InstagramFeed posts={instagram} profileUrl={INSTAGRAM_URL} />
            </div>
          </section>
        )}
      </main>
      <SiteFooter socialLinks={SOCIAL_LINKS} />
    </>
  )
}
