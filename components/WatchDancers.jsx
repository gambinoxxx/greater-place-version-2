'use client'

import { useState } from 'react'

// Two (or more) portrait performance videos side by side. Each shows its poster with a play button;
// clicking swaps in a native <video controls> that starts playing with sound (the click is the
// user's choice to play). Only one plays at a time: starting another returns the first to its poster.
// Nothing downloads until a video is clicked (the poster is a small WebP), so it costs no bandwidth
// for visitors who scroll past.
export default function WatchDancers({ videos }) {
  const [playing, setPlaying] = useState(null)

  return (
    <ul className="grid grid-cols-2 gap-4 pb-8 lg:gap-8 lg:pb-16">
      {videos.map((video, index) => (
        <li key={video.id ?? video.src} className={index % 2 === 1 ? 'translate-y-8 lg:translate-y-16' : ''}>
          <figure>
            <div className="relative aspect-[9/16] overflow-hidden bg-brand-black">
              {playing === index && video.youtubeId ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                  title={video.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : playing === index ? (
                <video
                  className="h-full w-full object-cover"
                  src={video.src}
                  poster={video.poster}
                  controls
                  autoPlay
                  playsInline
                  aria-label={video.title}
                  onEnded={() => setPlaying(null)}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(index)}
                  aria-label={`Play video: ${video.title}`}
                  className="group absolute inset-0 block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand-gold"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={video.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent" />
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gold shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none lg:h-[76px] lg:w-[76px]"
                  >
                    <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-brand-black lg:border-y-[12px] lg:border-l-[20px]" />
                  </span>
                </button>
              )}
            </div>
            <figcaption className="mt-4 font-serif text-xl">{video.title}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
