// Pick the pop-up to show: the newest active one whose dates include today. An end date counts as
// the whole day (shown until the end of that date in US Eastern time, plus a little slack).
export function pickActivePromo(promos, now = new Date()) {
  const t = now.getTime()
  const DAY = 24 * 60 * 60 * 1000
  return (
    promos
      .filter((p) => p.isActive)
      .filter((p) => !p.startsAt || new Date(p.startsAt).getTime() <= t)
      .filter((p) => !p.endsAt || new Date(p.endsAt).getTime() + DAY + 5 * 60 * 60 * 1000 > t)
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0] ?? null
  )
}
