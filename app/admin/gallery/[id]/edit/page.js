import { notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import { requireAdminPage } from '@/lib/admin-page'
import { isRecordId } from '@/lib/admin-api'
import { getImageEndpoint } from '@/lib/image-url'
import GalleryEditor from '@/components/admin/GalleryEditor'

export const metadata = { title: 'Admin - Edit Gallery' }
export const dynamic = 'force-dynamic'

export default async function EditGalleryEditorPage({ params }) {
  await requireAdminPage()
  const { id } = await params
  if (!isRecordId(id)) notFound()
  const record = await prisma.galleryItem.findUnique({ where: { id } })
  if (!record) notFound()
  return <GalleryEditor record={{ ...record, createdAt: undefined, updatedAt: undefined }} imageEndpoint={getImageEndpoint() ?? null} />
}
