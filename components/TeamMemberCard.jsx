import ImageKitImage from '@/components/ImageKitImage'
import { isImageUrl } from '@/lib/image-url'

// Portrait card for a TeamMember row: photo, name, role. `image` is only used when it is an
// absolute http(s) URL (rendered through ImageKit when it lives on our endpoint); anything else
// falls back to the placeholder.
export default function TeamMemberCard({ member }) {
  return (
    <div>
      <div className="relative aspect-[4/5]">
        {isImageUrl(member.image) ? (
          <ImageKitImage
            src={member.image}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          // No photo yet: a gold monogram (never another person's photo standing in for this member).
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(217,164,65,0.35),transparent_60%)] bg-atmos-card-media">
            <span className="font-serif text-5xl text-brand-gold">
              {String(member.name ?? '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-4 [overflow-wrap:anywhere] font-serif text-xl leading-tight">{member.name}</h3>
      <p className="mt-1 [overflow-wrap:anywhere] text-sm text-atmos-muted">{member.role}</p>
    </div>
  )
}
