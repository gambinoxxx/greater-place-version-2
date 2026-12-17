'use client'

import { useState } from 'react'

// One video shown as its poster with a play button; the video downloads only when tapped.
export default function InlineVideo({ src, poster, title, className = 'aspect-video' }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-brand-black ${className}`}>
        {playing ? (
          <video src={src} poster={poster} controls autoPlay playsInline className="h-full w-full object-contain" aria-label={title} />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand-gold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-transparent to-transparent" />
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gold shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
              <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-brand-black" />
            </span>
            <span className="absolute bottom-3 left-4 text-left text-sm font-semibold text-white">{title}</span>
          </button>
        )}
      </div>
    </figure>
  )
}
