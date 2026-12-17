import { crudRoutes } from '@/lib/admin-crud'
import { validatePromo } from '@/lib/admin-validation'

// PUT /api/admin/popups/[id]: update. DELETE: remove. Admin-only.
export const dynamic = 'force-dynamic'

const routes = crudRoutes({ model: 'promo', label: 'Pop-up', validate: validatePromo })
export const PUT = routes.PUT
export const DELETE = routes.DELETE
