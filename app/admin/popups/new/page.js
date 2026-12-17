import { requireAdminPage } from '@/lib/admin-page'
import { getImageEndpoint } from '@/lib/image-url'
import PromoEditor from '@/components/admin/PromoEditor'

export const metadata = { title: 'Admin - New Pop-up' }
export const dynamic = 'force-dynamic'

export default async function NewPromoEditorPage() {
  await requireAdminPage()
  return <PromoEditor record={null} imageEndpoint={getImageEndpoint() ?? null} />
}
