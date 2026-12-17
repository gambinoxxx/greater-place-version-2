import { crudRoutes } from '@/lib/admin-crud'
import { validateGalleryItem } from '@/lib/admin-validation'

// PUT /api/admin/gallery/[id]: update. DELETE: remove. Admin-only.
export const dynamic = 'force-dynamic'

const routes = crudRoutes({ model: 'galleryItem', label: 'Gallery item', validate: validateGalleryItem })
export const PUT = routes.PUT
export const DELETE = routes.DELETE
