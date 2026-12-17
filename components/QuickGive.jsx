'use client'

import { useEffect, useRef, useState } from 'react'
import { buildCashAppHref } from '@/lib/cashapp'

// Donate hero card: pick an amount (or type one) and give through Cash App in one tap. The big number
// counts up to the chosen amount so the choice feels alive. No payment is taken on this site.
const AMOUNTS = [25, 50, 100, 250]
const COVERS = {
  25: 'helps with rehearsal supplies',
  50: 'helps with costumes and props',
  100: 'helps a dancer get to a performance',
  250: 'helps carry a season of training',
}

export default function QuickGive() {
  const [amount, setAmount] = useState(50)
  const [other, setOther] = useState('')
  const [shown, setShown] = useState(50)
  const raf = useRef(0)
  const value = other ? Number(other) : amount

  useEffect(() => {
    const target = Number.isFinite(value) && value > 0 ? value : 0
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(target); return undefined }
    const from = shown
    const start = performance.now()
    const step = (t) => {
      const k = Math.min(1, (t - start) / 450)
      setShown(Math.round(from + (target - from) * (1 - (1 - k) ** 3)))
      if (k < 1) raf.current = requestAnimationFrame(step)
    }
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const href = buildCashAppHref(value)
  const cover = other ? 'goes wherever it is needed most' : COVERS[amount]

  return (
    <div className="w-full max-w-md rounded-3xl bg-brand-ivory/95 p-6 text-brand-black shadow-2xl ring-1 ring-brand-gold/50 backdrop-blur md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-black/60">Quick gift</p>
      <p className="mt-3 font-serif text-6xl leading-none" aria-live="polite">${shown.toLocaleString('en-US')}</p>
      <p className="mt-2 min-h-[1.5em] text-sm text-brand-black/70">{cover}</p>
      <div className="mt-5 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Amount">
        {AMOUNTS.map((a) => {
          const on = !other && amount === a
          return (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => { setOther(''); setAmount(a) }}
              className={`min-h-[48px] rounded-xl text-sm font-bold transition ${on ? 'bg-brand-black text-brand-gold' : 'bg-brand-black/5 hover:bg-brand-black/10'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold`}
            >
              ${a}
            </button>
          )
        })}
      </div>
      <label className="mt-3 flex items-center gap-2 rounded-xl bg-brand-black/5 px-4 focus-within:ring-2 focus-within:ring-brand-gold">
        <span className="whitespace-nowrap text-sm text-brand-black/60">Other $</span>
        <input
          inputMode="decimal"
          value={other}
          onChange={(e) => setOther(e.target.value.replace(/[^0-9.]/g, '').slice(0, 7))}
          placeholder="Any amount"
          className="h-12 w-full bg-transparent text-base outline-none"
          aria-label="Other amount in dollars"
        />
      </label>
      <a
        href={href ?? '#'}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!href}
        onClick={(e) => { if (!href) e.preventDefault() }}
        className={`mt-5 flex min-h-[52px] items-center justify-center gap-2 rounded-full text-base font-bold transition ${href ? 'bg-brand-gold text-brand-black hover:brightness-110' : 'cursor-not-allowed bg-brand-black/10 text-brand-black/40'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black`}
      >
        Give {href ? `$${value % 1 === 0 ? value : value.toFixed(2)}` : ''} with Cash App
      </a>
      <p className="mt-3 text-center text-xs text-brand-black/55">Opens Cash App in a new tab with your amount filled in.</p>
    </div>
  )
}
