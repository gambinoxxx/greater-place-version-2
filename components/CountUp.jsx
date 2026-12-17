'use client'

import { useEffect, useRef, useState } from 'react'

// A number that counts up from 0 the first time it scrolls into view.
export default function CountUp({ to, suffix = '', duration = 1200 }) {
  const ref = useRef(null)
  const [n, setN] = useState(to)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (t) => {
        const k = Math.min(1, (t - start) / duration)
        setN(Math.round(to * (1 - (1 - k) ** 3)))
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(node)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])
  return <span ref={ref}>{n}{suffix}</span>
}
