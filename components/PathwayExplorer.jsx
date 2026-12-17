'use client'

import { useEffect, useState } from 'react'
import Button from '@mui/material/Button'

// The four Pathway stages as an interactive explorer (merged Programs & Training page). A gold line
// fills as you move up the stages; the panel cross-fades between stages. Each stage keeps its own
// #slug so old /training#discover style links still open the right one.
export default function PathwayExplorer({ stages }) {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(null)
  const stage = stages[active]

  useEffect(() => {
    const fromHash = () => {
      const i = stages.findIndex((s) => `#${s.slug}` === window.location.hash)
      if (i >= 0) setActive(i)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [stages])

  return (
    <div>
      <div className="relative">
        <div aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden h-[3px] rounded bg-atmos-line md:block" />
        <div
          aria-hidden="true"
          className="absolute left-0 top-[22px] hidden h-[3px] rounded bg-brand-gold transition-[width] duration-700 ease-out motion-reduce:transition-none md:block"
          style={{ width: `${(active / (stages.length - 1)) * 100}%` }}
        />
        <ol role="tablist" aria-label="Pathway stages" className="relative grid grid-cols-2 gap-3 md:grid-cols-4">
          {stages.map((s, i) => {
            const on = i === active
            const done = i < active
            return (
              <li key={s.slug} id={s.slug} className="scroll-mt-32">
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="pathway-panel"
                  onClick={() => { setActive(i); setPlaying(null) }}
                  className="group flex w-full flex-col items-start gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-serif text-lg transition-all duration-500 motion-reduce:transition-none ${
                      on ? 'scale-110 border-brand-gold bg-brand-gold text-brand-black shadow-[0_0_0_6px_rgba(217,164,65,0.18)]' : done ? 'border-brand-gold bg-brand-gold/15 text-atmos' : 'border-atmos-line bg-atmos-card text-atmos-muted group-hover:border-brand-gold'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-atmos-muted">{s.number}</span>
                    <span className={`mt-1 block font-serif text-2xl md:text-3xl ${on ? 'text-atmos' : 'text-atmos-muted group-hover:text-atmos'}`}>{s.name}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <div id="pathway-panel" role="tabpanel" key={stage.slug} className="gp-stage-in mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative overflow-hidden rounded-2xl bg-brand-black">
          {stage.video && playing === stage.slug ? (
            <video src={stage.video.src} poster={stage.video.poster} controls autoPlay playsInline className="aspect-[4/3] w-full object-contain" aria-label={stage.video.title} />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={stage.image} alt={stage.photo} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-brand-black/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">{stage.track}</span>
              {stage.video && (
                <button
                  type="button"
                  onClick={() => setPlaying(stage.slug)}
                  className="group absolute bottom-4 right-4 flex items-center gap-3 rounded-full bg-brand-black/75 py-2 pl-2 pr-5 text-sm font-semibold text-white backdrop-blur transition hover:bg-brand-gold hover:text-brand-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
                >
                  <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gold group-hover:bg-brand-black">
                    <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-brand-black group-hover:border-l-brand-gold" />
                  </span>
                  Watch: {stage.video.title}
                </button>
              )}
            </>
          )}
        </div>
        <div>
          <p className="font-serif text-xl italic text-brand-gold">{stage.vision}</p>
          <h3 className="mt-3 font-serif text-3xl leading-tight md:text-5xl">{stage.headline}</h3>
          <p className="mt-6 leading-relaxed text-atmos-muted">{stage.description}</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-atmos-line py-4">
            {stage.meta.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-atmos-muted">{item.label}</dt>
                <dd className="mt-1 font-serif text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 space-y-2">
            {stage.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-atmos-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="solidRed" href={stage.cta.href}>{stage.cta.label}</Button>
            {active < stages.length - 1 && (
              <Button variant="outline" onClick={() => { setActive(active + 1); setPlaying(null) }}>Next: {stages[active + 1].name}</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
