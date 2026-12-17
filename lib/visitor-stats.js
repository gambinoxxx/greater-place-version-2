import prisma from '@/lib/prisma'

// Aggregated, anonymous visit numbers for /admin/visitors and the Growlinkz reporting endpoint.
export async function getVisitorStats(days = 30) {
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
  const week = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const where = { createdAt: { gte: since } }
  const [total, lastWeek, pages, referrers, devices, countries, daily] = await Promise.all([
    prisma.pageView.count({ where }),
    prisma.pageView.count({ where: { createdAt: { gte: week } } }),
    prisma.pageView.groupBy({ by: ['path'], where, _count: { _all: true }, orderBy: { _count: { path: 'desc' } }, take: 10 }),
    prisma.pageView.groupBy({ by: ['referrer'], where: { ...where, referrer: { not: null } }, _count: { _all: true }, orderBy: { _count: { referrer: 'desc' } }, take: 10 }),
    prisma.pageView.groupBy({ by: ['device'], where, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ['country'], where: { ...where, country: { not: null } }, _count: { _all: true }, orderBy: { _count: { country: 'desc' } }, take: 10 }),
    prisma.$queryRaw`SELECT to_char(date_trunc('day', "createdAt"), 'YYYY-MM-DD') AS day, COUNT(*)::int AS views
                     FROM "PageView" WHERE "createdAt" >= ${since} GROUP BY 1 ORDER BY 1`,
  ])
  return {
    days,
    total,
    lastWeek,
    daily,
    pages: pages.map((p) => ({ path: p.path, views: p._count._all })),
    referrers: referrers.map((r) => ({ source: r.referrer, views: r._count._all })),
    devices: devices.map((d) => ({ device: d.device ?? 'unknown', views: d._count._all })),
    countries: countries.map((c) => ({ country: c.country, views: c._count._all })),
  }
}
