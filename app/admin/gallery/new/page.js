import { requireAdminPage } from '@/lib/admin-page'
import { getImageEndpoint } from '@/lib/image-url'
import GalleryEditor from '@/components/admin/GalleryEditor'

export const metadata = { title: 'Admin - New Gallery' }
export const dynamic = 'force-dynamic'

export default async function NewGalleryEditorPage() {
  await requireAdminPage()
  return <GalleryEditor record={null} imageEndpoint={getImageEndpoint() ?? null} />
}
