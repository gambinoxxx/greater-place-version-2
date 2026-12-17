import { db } from '@/lib/db-cache'
import { BUILT_IN_GALLERY } from '@/lib/gallery-data'
import { youtubeId } from '@/lib/admin-validation'

// Public gallery items, oldest-first by sortOrder. Falls back to the built-in media when the table is
// empty (or the database cannot be reached), so /gallery and the homepage never show an empty space.
export async function getGalleryItems() {
  let rows = []
  try {
    rows = await db.galleryItem.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] })
  } catch {
    rows = []
  }
  const items = rows.length ? rows : BUILT_IN_GALLERY
  return items.map((item) => {
    const yt = item.kind === 'youtube' ? youtubeId(item.src) : null
    return {
      id: item.id,
      kind: item.kind,
      title: item.title,
      src: item.src,
      youtubeId: yt,
      poster: item.poster || (yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null),
      featured: Boolean(item.featured),
      w: item.w ?? null,
      h: item.h ?? null,
    }
  })
}

// Videos for the homepage "Watch our dancers" preview: featured videos first, at most `count`.
export async function getFeaturedVideos(count = 2) {
  const items = (await getGalleryItems()).filter((i) => i.kind !== 'photo' && i.poster)
  const featured = items.filter((i) => i.featured)
  return [...featured, ...items.filter((i) => !i.featured)].slice(0, count)
}
