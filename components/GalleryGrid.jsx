'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

// /gallery: filter (All, Videos, Photos), a video row and a photo masonry, plus a full-screen viewer.
// Speed: only small poster images and photos load with the page (lazily, as they scroll into view).
// A video downloads only when a visitor opens it; YouTube loads only after a tap (privacy-friendly
// youtube-nocookie player). The viewer supports arrow keys, swipe and Escape.
const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'video', label: 'Videos' },
  { key: 'photo', label: 'Photos' },
]

export default function GalleryGrid({ items }) {
  const [filter, setFilter] = useState('all')
  const [openIndex, setOpenIndex] = useState(null)
  const shown = useMemo(
    () => items.filter((i) => filter === 'all' || (filter === 'photo' ? i.kind === 'photo' : i.kind !== 'photo')),
    [items, filter],
  )
  const videos = shown.filter((i) => i.kind !== 'photo')
  const photos = shown.filter((i) => i.kind === 'photo')
  const ordered = [...videos, ...photos]

  return (
    <>
      <div role="tablist" aria-label="Show" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`min-h-[44px] rounded-full px-6 text-sm font-semibold transition ${
              filter === f.key ? 'bg-brand-gold text-brand-black' : 'border border-atmos-line text-atmos hover:border-brand-gold'
            } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {videos.length > 0 && (
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {videos.map((item, i) => (
            <li key={item.id} className="gp-gallery-in" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Play video: ${item.title}`}
                className="group relative block aspect-[9/14] w-full overflow-hidden rounded-xl bg-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                {item.poster && <img src={item.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />}
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-brand-black/10 to-transparent" />
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gold shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-brand-black" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-left font-serif text-base leading-snug text-white">{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {photos.length > 0 && (
        <ul className="mt-10 columns-2 gap-4 md:columns-3 lg:gap-6">
          {photos.map((item, i) => (
            <li key={item.id} className="gp-gallery-in mb-4 break-inside-avoid lg:mb-6" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <button
                type="button"
                onClick={() => setOpenIndex(videos.length + i)}
                aria-label={`Open photo: ${item.title}`}
                className="group relative block w-full overflow-hidden rounded-xl bg-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width={item.w ?? undefined}
                  height={item.h ?? undefined}
                  className="h-auto w-full transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-brand-black/80 to-transparent p-3 text-left text-sm text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {openIndex !== null && ordered[openIndex] && (
        <Viewer items={ordered} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  )
}

function Viewer({ items, index, onIndex, onClose }) {
  const item = items[index]
  const closeRef = useRef(null)
  const touch = useRef(null)
  const go = useCallback((d) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      prevFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="gp-popup fixed inset-0 z-[90] flex flex-col bg-brand-black/95 text-white"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <div className="flex items-center justify-between gap-4 p-4">
        <p className="min-w-0 truncate font-serif text-lg">{item.title}</p>
        <div className="flex items-center gap-3">
          <span className="text-sm text-white/60">{index + 1} / {items.length}</span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20">
        {item.kind === 'photo' ? (
          <img key={item.id} src={item.src} alt={item.title} className="gp-popup-card max-h-full max-w-full rounded-lg object-contain" />
        ) : item.youtubeId ? (
          <iframe
            key={item.id}
            className="aspect-video w-full max-w-5xl rounded-lg"
            src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&playsinline=1&rel=0`}
            title={item.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <video key={item.id} src={item.src} poster={item.poster ?? undefined} controls autoPlay playsInline className="max-h-full max-w-full rounded-lg" />
        )}
        {items.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-black md:flex">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-black md:flex">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
