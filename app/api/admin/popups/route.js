import { crudRoutes } from '@/lib/admin-crud'
import { validatePromo } from '@/lib/admin-validation'

// POST /api/admin/popups: add a pop-up. Admin-only (proxy.js matcher + adminRoute re-check).
export const dynamic = 'force-dynamic'

const routes = crudRoutes({ model: 'promo', label: 'Pop-up', validate: validatePromo })
export const POST = routes.POST
