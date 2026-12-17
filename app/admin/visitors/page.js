import { requireAdminPage } from '@/lib/admin-page'
import AdminTopbar from '@/components/admin/AdminTopbar'
import { CONTENT, PANEL } from '@/components/admin/ui'
import { getVisitorStats } from '@/lib/visitor-stats'

// Visitors: anonymous page views over the last 30 days (see /privacy for what is collected).
export const metadata = { title: 'Admin - Visitors' }
export const dynamic = 'force-dynamic'

function Bars({ rows, label, value }) {
  const max = Math.max(1, ...rows.map((r) => r[value]))
  if (rows.length === 0) return <p className="text-sm text-brand-ivory/[0.45]">No visits yet.</p>
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r[label]} className="text-sm">
          <div className="flex justify-between gap-3"><span className="truncate">{r[label]}</span><span className="text-brand-ivory/60">{r[value]}</span></div>
          <div className="mt-1 h-1.5 rounded bg-brand-ivory/[0.06]"><div className="h-full rounded bg-brand-gold" style={{ width: `${(r[value] / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  )
}

export default async function AdminVisitorsPage() {
  await requireAdminPage()
  let stats = null
  try { stats = await getVisitorStats(30) } catch { stats = null }

  return (
    <>
      <AdminTopbar title="Visitors" />
      <div className={CONTENT}>
        {!stats ? (
          <p className="text-sm text-brand-ivory/60">Visitor numbers are not available right now.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              {[{ k: 'Page views, last 30 days', v: stats.total }, { k: 'Page views, last 7 days', v: stats.lastWeek }, { k: 'Countries', v: stats.countries.length }].map((s) => (
                <div key={s.k} className={`${PANEL} p-5`}>
                  <p className="text-[10.5px] uppercase tracking-[0.1em] text-brand-ivory/[0.55]">{s.k}</p>
                  <p className="mt-2 font-serif text-4xl">{s.v.toLocaleString('en-US')}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <section className={`${PANEL} p-5`}><h2 className="mb-4 font-serif text-lg">Top pages</h2><Bars rows={stats.pages} label="path" value="views" /></section>
              <section className={`${PANEL} p-5`}><h2 className="mb-4 font-serif text-lg">Where visitors came from</h2><Bars rows={stats.referrers} label="source" value="views" /></section>
              <section className={`${PANEL} p-5`}><h2 className="mb-4 font-serif text-lg">Phone or computer</h2><Bars rows={stats.devices} label="device" value="views" /></section>
              <section className={`${PANEL} p-5`}><h2 className="mb-4 font-serif text-lg">Countries</h2><Bars rows={stats.countries} label="country" value="views" /></section>
            </div>
          </>
        )}
      </div>
    </>
  )
}
