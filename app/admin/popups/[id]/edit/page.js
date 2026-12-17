import { notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import { requireAdminPage } from '@/lib/admin-page'
import { isRecordId } from '@/lib/admin-api'
import { getImageEndpoint } from '@/lib/image-url'
import PromoEditor from '@/components/admin/PromoEditor'

export const metadata = { title: 'Admin - Edit Pop-up' }
export const dynamic = 'force-dynamic'

export default async function EditPromoEditorPage({ params }) {
  await requireAdminPage()
  const { id } = await params
  if (!isRecordId(id)) notFound()
  const record = await prisma.promo.findUnique({ where: { id } })
  if (!record) notFound()
  return <PromoEditor record={{ ...record, createdAt: undefined, updatedAt: undefined }} imageEndpoint={getImageEndpoint() ?? null} />
}
