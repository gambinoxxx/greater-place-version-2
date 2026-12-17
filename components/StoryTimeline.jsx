'use client'

import { useEffect, useRef, useState } from 'react'

// Scroll-driven timeline for /our-story. A gold line grows down the page as the reader scrolls, and each
// chapter fades and slides in as it reaches the middle of the screen. With reduced motion everything is
// shown at once and nothing moves.
export default function StoryTimeline({ chapters }) {
  const wrapRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [seen, setSeen] = useState(() => new Set())

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setProgress(1)
      setSeen(new Set(chapters.map((c) => c.key)))
      return undefined
    }
    let frame = 0
    const update = () => {
      frame = 0
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const mid = window.innerHeight * 0.6
      setProgress(Math.max(0, Math.min(1, (mid - rect.top) / rect.height)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSeen((prev) => new Set(prev).add(entry.target.dataset.key))
        })
      },
      { rootMargin: '0px 0px -30% 0px', threshold: 0.2 },
    )
    wrapRef.current?.querySelectorAll('[data-key]').forEach((n) => io.observe(n))
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [chapters])

  return (
    <div ref={wrapRef} className="relative">
      <div aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-[3px] rounded bg-atmos-line md:left-1/2 md:-translate-x-1/2" />
      <div aria-hidden="true" className="absolute left-[19px] top-0 w-[3px] origin-top rounded bg-brand-gold md:left-1/2 md:-translate-x-1/2" style={{ height: `${progress * 100}%` }} />
      <ol className="relative space-y-16 md:space-y-28">
        {chapters.map((c, i) => {
          const on = seen.has(c.key)
          const right = i % 2 === 1
          return (
            <li key={c.key} data-key={c.key} className="relative grid gap-6 pl-14 md:grid-cols-2 md:gap-16 md:pl-0">
              <span
                aria-hidden="true"
                className={`absolute left-[8px] top-2 h-[25px] w-[25px] rounded-full border-[3px] transition-all duration-500 md:left-1/2 md:-translate-x-1/2 ${on ? 'scale-110 border-brand-gold bg-brand-gold shadow-[0_0_0_8px_rgba(217,164,65,0.2)]' : 'border-atmos-line bg-atmos-card'}`}
              />
              <div className={`${right ? 'md:order-2 md:pl-16' : 'md:pr-16 md:text-right'} transition-all duration-700 ease-out ${on ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                {c.year && <p className="font-serif text-5xl text-brand-gold md:text-6xl">{c.year}</p>}
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">Chapter {i + 1}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{c.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-atmos-muted">{c.text}</p>
              </div>
              <div className={`${right ? 'md:order-1 md:pr-16' : 'md:pl-16'} transition-all delay-150 duration-700 ease-out ${on ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
