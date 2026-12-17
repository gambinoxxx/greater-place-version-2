import Link from 'next/link'
import HeroVideo from '@/components/HeroVideo'

// Top-of-page hero for inner pages: optional breadcrumb, eyebrow, serif heading, supporting copy,
// an actions slot (buttons), an optional media slot below, and an optional full-bleed background
// video (backgroundVideo, backgroundVideoPoster) or background image (backgroundImage) behind
// everything else in the hero. If both are given, the video wins and backgroundImage is ignored.
// backgroundImageClassName and scrim (elements) override the image's crop and the default dark scrim
// for photos that need a lighter touch. With a video, scrim (when given) is added on top of
// HeroVideo's own even scrim, for videos that need extra contrast behind the heading.
export default function PageHero({
  eyebrow,
  title,
  children,
  breadcrumb,
  actions,
  media,
  backgroundVideo,
  backgroundVideoPoster,
  backgroundImage,
  backgroundImageClassName = '',
  scrim,
  whiteText = false,
  aside,
}) {
  const hasBackground = Boolean(backgroundVideo || backgroundImage)
  const foregroundClass = whiteText ? 'text-white' : 'text-atmos'
  const mutedClass = whiteText ? 'text-white' : 'text-atmos-muted'
  return (
    <section
      data-theme="dark"
      className={`pb-16 pt-32 md:pb-24 md:pt-40 ${hasBackground ? 'relative overflow-hidden' : ''}`}
    >
      {backgroundVideo && <HeroVideo src={backgroundVideo} poster={backgroundVideoPoster} />}
      {backgroundVideo && scrim && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">{scrim}</div>
      )}
      {!backgroundVideo && backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={backgroundImage} alt="" className={`h-full w-full object-cover ${backgroundImageClassName}`} />
          {/* Scrim: dark gradient over the photo, keeps text readable regardless of the photo's own
              brightness. Stronger at the top (/75) than a first pass (/55) — the heading sits there,
              and get-involved.PNG's bright sky washed it out at /55. */}
          {scrim ?? (
            <div className="absolute inset-0 bg-gradient-to-b from-brand-black/75 via-brand-black/85 to-brand-black" />
          )}
        </div>
      )}
      <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12 ${hasBackground ? 'relative' : ''} ${aside ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16' : ''}`}>
        <div>
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-atmos-muted">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumb.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="underline-offset-4 hover:text-atmos hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-atmos">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className={`text-xs font-bold uppercase tracking-[0.2em] ${mutedClass}`}>{eyebrow}</p>
        <h1 className={`mt-6 max-w-4xl break-words font-serif text-4xl leading-[1.05] sm:text-5xl md:text-7xl ${foregroundClass}`}>{title}</h1>
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${mutedClass}`}>{children}</p>
        {actions && <div className="mt-10 flex flex-wrap gap-4">{actions}</div>}
        {media && <div className="mt-14">{media}</div>}
        </div>
        {aside && <div className="mt-12 lg:mt-0">{aside}</div>}
      </div>
    </section>
  )
}
