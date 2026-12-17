import Link from 'next/link'
import prisma from '@/lib/prisma'
import { requireAdminPage } from '@/lib/admin-page'
import AdminTopbar from '@/components/admin/AdminTopbar'
import ConfirmDelete from '@/components/admin/ConfirmDelete'
import { BTN_RED, CONTENT, FOCUS, HAIR, ICON_BTN } from '@/components/admin/ui'
import { youtubeId } from '@/lib/admin-validation'

// Gallery: photos and videos shown on /gallery. Featured items also appear on the homepage.
export const metadata = { title: 'Admin - Gallery' }
export const dynamic = 'force-dynamic'

const KIND_LABEL = { photo: 'Photo', video: 'Video', youtube: 'YouTube' }
const thumb = (item) =>
  item.kind === 'photo' ? item.src : item.poster || (item.kind === 'youtube' && youtubeId(item.src) ? `https://i.ytimg.com/vi/${youtubeId(item.src)}/hqdefault.jpg` : null)

export default async function AdminGalleryPage() {
  await requireAdminPage()
  const items = await prisma.galleryItem.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] })

  return (
    <>
      <AdminTopbar title="Gallery">
        <Link href="/admin/gallery/new" className={BTN_RED}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg>
          Add Photo or Video
        </Link>
      </AdminTopbar>
      <div className={CONTENT}>
        {items.length === 0 ? (
          <p className={`rounded-lg border p-8 text-sm text-brand-ivory/[0.55] ${HAIR}`}>
            The gallery is showing the built-in photos and videos. Add your own to replace them.{' '}
            <Link href="/admin/gallery/new" className="underline underline-offset-4">Add the first one</Link>
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col gap-3 rounded-lg border border-brand-ivory/[0.14] bg-brand-ivory/[0.02] p-[18px]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-brand-navyDeep">
                  {thumb(item) && <img src={thumb(item)} alt="" loading="lazy" className="h-full w-full object-cover" />}
                  <span className="absolute left-2 top-2 rounded bg-brand-black/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{KIND_LABEL[item.kind] ?? item.kind}</span>
                  {item.featured && <span className="absolute right-2 top-2 rounded bg-brand-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-black">Homepage</span>}
                </div>
                <h2 className="truncate font-serif text-base">
                  <Link href={`/admin/gallery/${item.id}/edit`} className={`hover:underline ${FOCUS}`}>{item.title}</Link>
                </h2>
                <div className="flex items-center justify-between gap-2 border-t border-brand-ivory/[0.14] pt-3">
                  <span className="font-mono text-[11px] text-brand-ivory/[0.38]">Order {item.sortOrder}</span>
                  <div className="flex gap-1.5">
                    <Link href={`/admin/gallery/${item.id}/edit`} aria-label={`Edit: ${item.title}`} className={ICON_BTN}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>
                    </Link>
                    <ConfirmDelete endpoint={`/api/admin/gallery/${item.id}`} name={item.title} kind="gallery item" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
