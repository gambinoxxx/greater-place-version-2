import { crudRoutes } from '@/lib/admin-crud'
import { validateGalleryItem } from '@/lib/admin-validation'

// POST /api/admin/gallery: add a gallery item. Admin-only (proxy.js matcher + adminRoute re-check).
export const dynamic = 'force-dynamic'

const routes = crudRoutes({ model: 'galleryItem', label: 'Gallery item', validate: validateGalleryItem })
export const POST = routes.POST
