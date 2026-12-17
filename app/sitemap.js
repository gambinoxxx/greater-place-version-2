import { db } from '@/lib/db-cache'
import { SITE_URL } from '@/lib/site'

// /sitemap.xml: every public page, plus each published blog post and event. Regenerated hourly.
export const revalidate = 3600

const PAGES = [
  ['', 1, 'weekly'],
  ['/programs', 0.9, 'monthly'],
  ['/gallery', 0.9, 'weekly'],
  ['/events', 0.9, 'weekly'],
  ['/our-story', 0.8, 'monthly'],
  ['/team', 0.7, 'monthly'],
  ['/donate', 0.8, 'monthly'],
  ['/get-involved', 0.7, 'monthly'],
  ['/blog', 0.7, 'weekly'],
  ['/contact', 0.6, 'yearly'],
  ['/privacy', 0.2, 'yearly'],
]

export default async function sitemap() {
  const now = new Date()
  const entries = PAGES.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority }))
  try {
    const [posts, events] = await Promise.all([
      db.post.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
      db.event.findMany({ select: { slug: true, updatedAt: true } }),
    ])
    posts.forEach((p) => entries.push({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, changeFrequency: 'monthly', priority: 0.6 }))
    events.forEach((e) => entries.push({ url: `${SITE_URL}/events/${e.slug}`, lastModified: e.updatedAt, changeFrequency: 'weekly', priority: 0.6 }))
  } catch {
    // Database unavailable: the static pages are still listed.
  }
  return entries
}
