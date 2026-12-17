'use client'

import Link from 'next/link'
import AdminTopbar from '@/components/admin/AdminTopbar'
import CoverImageField from '@/components/admin/CoverImageField'
import useAdminForm from '@/components/admin/useAdminForm'
import { BTN_OUTLINE, BTN_RED, CONTENT, FIELD_ERROR, INPUT, LABEL, segment, SEGMENT_WRAP } from '@/components/admin/ui'
import { validateGalleryItem } from '@/lib/admin-validation'

// Add / Edit a gallery item. Photos upload straight to ImageKit. Videos are best posted to YouTube
// (free, fast everywhere) and pasted here as a link; an MP4 link from ImageKit also works.
const LIST_HREF = '/admin/gallery'
const KINDS = [
  { value: 'photo', label: 'Photo' },
  { value: 'youtube', label: 'YouTube video' },
  { value: 'video', label: 'MP4 video link' },
]

export default function GalleryEditor({ record, imageEndpoint }) {
  const editing = Boolean(record)
  const form = useAdminForm({
    initial: {
      title: record?.title ?? '',
      kind: record?.kind ?? 'photo',
      src: record?.src ?? '',
      poster: record?.poster ?? '',
      featured: record?.featured ?? false,
      sortOrder: record?.sortOrder ?? 0,
    },
    validate: validateGalleryItem,
    endpoint: editing ? `/api/admin/gallery/${record.id}` : '/api/admin/gallery',
    method: editing ? 'PUT' : 'POST',
    redirectTo: LIST_HREF,
    idPrefix: 'gallery',
    slugFrom: null,
  })
  const { values, set, errors, message, status, alertRef, saving } = form

  return (
    <form noValidate aria-busy={saving} onSubmit={(e) => { e.preventDefault(); form.submit() }}>
      <AdminTopbar title={editing ? 'Edit Gallery Item' : 'Add to Gallery'} back={LIST_HREF}>
        <Link href={LIST_HREF} className={BTN_OUTLINE}>Cancel</Link>
        <button type="submit" className={BTN_RED} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </AdminTopbar>
      <div className={`${CONTENT} max-w-3xl`}>
        {status === 'error' && message && (
          <div ref={alertRef} tabIndex={-1} role="alert" className="mb-6 rounded-md border border-brand-red/50 bg-brand-red/10 px-4 py-3 text-sm">{message}</div>
        )}

        <span className={`${LABEL} !mt-0`}>Type</span>
        <div className={SEGMENT_WRAP} role="radiogroup" aria-label="Type">
          {KINDS.map((k) => (
            <button key={k.value} type="button" role="radio" aria-checked={values.kind === k.value} className={segment(values.kind === k.value)} onClick={() => set('kind', k.value)}>
              {k.label}
            </button>
          ))}
        </div>
        {errors.kind && <p role="alert" className={FIELD_ERROR}>{errors.kind}</p>}

        <label htmlFor="gallery-title" className={LABEL}>Caption</label>
        <input id="gallery-title" value={values.title} onChange={(e) => set('title', e.target.value)} maxLength={200} aria-invalid={Boolean(errors.title)} className={INPUT} placeholder="e.g. Flag worship at the Christmas concert" />
        {errors.title && <p role="alert" className={FIELD_ERROR}>{errors.title}</p>}

        {values.kind === 'photo' ? (
          <>
            <CoverImageField label="Photo" value={values.src} onChange={(v) => set('src', v)} error={errors.src} folder="/gallery" imageEndpoint={imageEndpoint} />
            <span id="gallery-src" tabIndex={-1} />
          </>
        ) : (
          <>
            <label htmlFor="gallery-src" className={LABEL}>{values.kind === 'youtube' ? 'YouTube link' : 'MP4 video link'}</label>
            <input id="gallery-src" type="url" inputMode="url" value={values.src} onChange={(e) => set('src', e.target.value)} placeholder={values.kind === 'youtube' ? 'https://youtu.be/...' : 'https://ik.imagekit.io/.../video.mp4'} maxLength={2000} aria-invalid={Boolean(errors.src)} className={INPUT} />
            {errors.src && <p role="alert" className={FIELD_ERROR}>{errors.src}</p>}
            <p className="mt-2 text-xs text-brand-ivory/[0.45]">
              {values.kind === 'youtube'
                ? 'Upload the video to the Greater Place YouTube channel, then paste its link. It plays only when a visitor taps it, so the page stays fast.'
                : 'Use a compressed MP4 (under 20 MB). Videos load only when a visitor taps play.'}
            </p>
            <CoverImageField label={values.kind === 'youtube' ? 'Cover image (optional, YouTube’s thumbnail is used otherwise)' : 'Cover image'} value={values.poster} onChange={(v) => set('poster', v)} error={errors.poster} folder="/gallery" imageEndpoint={imageEndpoint} />
            <span id="gallery-poster" tabIndex={-1} />
          </>
        )}

        <label className="mt-6 flex items-center gap-3 text-sm">
          <input type="checkbox" checked={values.featured} onChange={(e) => set('featured', e.target.checked)} className="h-4 w-4 accent-brand-red" />
          Show on the homepage (up to 4 featured items)
        </label>

        <label htmlFor="gallery-sortOrder" className={LABEL}>Order (lower numbers show first)</label>
        <input id="gallery-sortOrder" type="number" value={values.sortOrder} onChange={(e) => set('sortOrder', Number.parseInt(e.target.value || '0', 10))} className={`${INPUT} max-w-[140px]`} />
      </div>
    </form>
  )
}
