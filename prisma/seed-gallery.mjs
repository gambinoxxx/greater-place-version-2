// Copy the built-in gallery media (lib/gallery-data.js) into the GalleryItem table so each item can be
// edited or removed in /admin/gallery. Safe to re-run: it only adds built-in items whose file is not in
// the table yet. Run after the migration, and again whenever new built-in photos ship:
//   node prisma/seed-gallery.mjs
import { PrismaClient } from '@prisma/client'
import { BUILT_IN_GALLERY } from '../lib/gallery-data.js'

const prisma = new PrismaClient()
const have = new Set((await prisma.galleryItem.findMany({ select: { src: true } })).map((r) => r.src))
const missing = BUILT_IN_GALLERY.filter((item) => !have.has(item.src))
if (missing.length === 0) {
  console.log('Gallery is up to date; nothing to add.')
} else {
  await prisma.galleryItem.createMany({
    data: missing.map(({ kind, title, src, poster, featured, sortOrder }) => ({ kind, title, src, poster, featured, sortOrder })),
  })
  console.log(`Added ${missing.length} gallery items.`)
}
await prisma.$disconnect()
