import Link from 'next/link'
import prisma from '@/lib/prisma'
import { requireAdminPage } from '@/lib/admin-page'
import AdminTopbar from '@/components/admin/AdminTopbar'
import ConfirmDelete from '@/components/admin/ConfirmDelete'
import { BTN_RED, CONTENT, FOCUS, HAIR, ICON_BTN } from '@/components/admin/ui'
import { pickActivePromo } from '@/lib/promo'

// Pop-ups: announcements (event posters, campaigns) that visitors see once when they open the site.
export const metadata = { title: 'Admin - Pop-ups' }
export const dynamic = 'force-dynamic'

const day = (d) => (d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : null)

export default async function AdminPopupsPage() {
  await requireAdminPage()
  const promos = await prisma.promo.findMany({ orderBy: { createdAt: 'desc' } })
  const live = pickActivePromo(promos)

  return (
    <>
      <AdminTopbar title="Pop-ups">
        <Link href="/admin/popups/new" className={BTN_RED}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg>
          New Pop-up
        </Link>
      </AdminTopbar>
      <div className={CONTENT}>
        <p className="mb-6 max-w-2xl text-sm text-brand-ivory/[0.55]">
          Visitors see the newest active pop-up once, a moment after they open the website. Saving a new one shows it to everyone again.
        </p>
        {promos.length === 0 ? (
          <p className={`rounded-lg border p-8 text-sm text-brand-ivory/[0.55] ${HAIR}`}>
            No pop-ups yet. <Link href="/admin/popups/new" className="underline underline-offset-4">Create one for your next event</Link>
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {promos.map((p) => (
              <li key={p.id} className="flex flex-col gap-3 rounded-lg border border-brand-ivory/[0.14] bg-brand-ivory/[0.02] p-[18px]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-brand-navyDeep">
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-contain" />
                  <span className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${live?.id === p.id ? 'bg-emerald-500 text-black' : 'bg-brand-black/70'}`}>
                    {live?.id === p.id ? 'Showing now' : p.isActive ? 'Scheduled / waiting' : 'Off'}
                  </span>
                </div>
                <h2 className="truncate font-serif text-base">
                  <Link href={`/admin/popups/${p.id}/edit`} className={`hover:underline ${FOCUS}`}>{p.title}</Link>
                </h2>
                <div className="flex items-center justify-between gap-2 border-t border-brand-ivory/[0.14] pt-3">
                  <span className="text-[11px] text-brand-ivory/[0.45]">
                    {day(p.startsAt) || day(p.endsAt) ? `${day(p.startsAt) ?? 'Now'} – ${day(p.endsAt) ?? 'no end'}` : 'No dates'}
                  </span>
                  <div className="flex gap-1.5">
                    <Link href={`/admin/popups/${p.id}/edit`} aria-label={`Edit: ${p.title}`} className={ICON_BTN}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>
                    </Link>
                    <ConfirmDelete endpoint={`/api/admin/popups/${p.id}`} name={p.title} kind="pop-up" />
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
