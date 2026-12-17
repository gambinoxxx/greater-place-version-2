import Link from 'next/link'
import ImageKitImage from '@/components/ImageKitImage'
import { isImageUrl } from '@/lib/image-url'
import { fallbackPhoto } from '@/lib/fallback-images'

// Also used for Classes data: Class and Program share the same shape, so pass `href` to
// point at /classes#<slug> instead of the default /programs#<slug>. `badge` is a string or a node
// (e.g. <CategoryTag />); `expanded` shows the whole description instead of three lines.
                                                             // Surface colours come from the page atmosphere (--atmos-card*, see app/globals.css): a dark navy card in a
// dark zone, an outlined light card in a light zone. Do not hardcode brand-navy / brand-ivory here.
export default function ProgramCard({
  program,
  badge,
  href = `/programs#${program.slug}`,
  ctaLabel = 'Learn more',
  expanded = false,
}) {
  const hasImage = true
  const imageSrc = isImageUrl(program.image) ? program.image : fallbackPhoto(program.slug, `${program.title} ${program.description ?? ''}`)

  return (
    <article
      id={program.slug}
      className="group relative flex scroll-mt-24 flex-col border border-atmos-line bg-atmos-card text-atmos"
    >
      <div className="relative aspect-[4/3] bg-atmos-card-media">
        {hasImage && (
          <ImageKitImage
            src={imageSrc}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {badge && (
          <div className="absolute left-0 top-0">
            {typeof badge === 'string' ? (
              <span className="block bg-atmos px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-atmos-inverse">
                {badge}
              </span>
            ) : (
              badge
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-serif text-2xl leading-tight">
          <Link
            href={href}
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-current"
          >
            {program.title}
          </Link>
        </h3>
        <p className={`${expanded ? '' : 'line-clamp-3 '}text-sm leading-relaxed text-atmos-card-muted`}>{program.description}</p>
        <p aria-hidden="true" className="mt-auto pt-2 text-xs font-bold uppercase tracking-[0.16em]">
          {ctaLabel}
        </p>
      </div>
    </article>
  )
}
