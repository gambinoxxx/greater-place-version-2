import { db } from '@/lib/db-cache'
import { pickActivePromo } from '@/lib/promo'
import PromoPopup from '@/components/PromoPopup'

// Reads the active pop-up (cached, see lib/db-cache.js) and hands it to the client component. A
// database problem must never break a page, so any error simply means "no pop-up".
export default async function PromoPopupServer() {
  let promo = null
  try {
    const promos = await db.promo.findMany({ where: { isActive: true }, orderBy: { updatedAt: 'desc' }, take: 10 })
    const p = pickActivePromo(promos)
    if (p) {
      promo = {
        id: p.id,
        updatedAt: new Date(p.updatedAt).toISOString(),
        title: p.title,
        image: p.image,
        message: p.message,
        buttonText: p.buttonText,
        buttonUrl: p.buttonUrl,
      }
    }
  } catch {
    promo = null
  }
  return <PromoPopup promo={promo} />
}
