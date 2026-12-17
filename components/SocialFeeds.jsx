'use client'

import { useState } from 'react'

// /gallery: latest YouTube videos (play right here, in a privacy-friendly player that loads only on
// tap) and latest Instagram posts (open on Instagram). Fed by lib/social-feeds.js, cached hourly.
export function YouTubeFeed({ videos, channelUrl }) {
  const [open, setOpen] = useState(null)
  return (
    <div>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <li key={v.id} className="gp-gallery-in" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
            <div className="relative aspect-video overflow-hidden rounded-xl bg-brand-black">
              {open === v.id ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setOpen(v.id)} aria-label={`Play on this page: ${v.title}`} className="group absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand-gold">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-black/70 to-transparent" />
                  <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#FF0000] shadow-lg transition-transform group-hover:scale-110">
                    <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[17px] border-y-transparent border-l-white" />
                  </span>
                  {v.isShort && <span className="absolute left-3 top-3 rounded bg-brand-black/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Short</span>}
                </button>
              )}
            </div>
            <p className="mt-3 line-clamp-2 font-serif text-lg leading-snug">{v.title}</p>
          </li>
        ))}
      </ul>
      {channelUrl && (
        <a href={channelUrl} target="_blank" rel="noopener" className="mt-10 inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#FF0000] px-6 text-sm font-bold text-white transition hover:brightness-110">
          Subscribe on YouTube
        </a>
      )}
    </div>
  )
}

export function InstagramFeed({ posts, profileUrl }) {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {posts.map((p, i) => (
          <li key={p.id} className="gp-gallery-in" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
            <a href={p.permalink} target="_blank" rel="noopener" aria-label={`Open on Instagram: ${p.title}`} className="group relative block aspect-square overflow-hidden rounded-xl bg-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
              {p.isVideo && (
                <span aria-hidden="true" className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-black/70">
                  <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-white" />
                </span>
              )}
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-black/80 to-transparent p-3 text-left text-xs text-white opacity-0 transition group-hover:opacity-100">{p.title}</span>
            </a>
          </li>
        ))}
      </ul>
      {profileUrl && (
        <a href={profileUrl} target="_blank" rel="noopener" className="mt-10 inline-flex min-h-[48px] items-center gap-3 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-6 text-sm font-bold text-white transition hover:brightness-110">
          Follow on Instagram
        </a>
      )}
    </div>
  )
}
