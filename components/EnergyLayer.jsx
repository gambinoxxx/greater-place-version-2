'use client'

import { useEffect, useRef } from 'react'

// The homepage's "energy" layer. Mount once on the page. It renders a thin gold scroll-progress line and runs
// three small behaviours, all of which switch themselves off for people who ask for reduced motion:
//   1. sets html[data-fun], which scopes the button shine and card effects in globals.css to this page
//   2. gives every [data-lit] element a pointer-following light (--mx / --my) for its hover glow
//   3. moves a soft gold "stage light" across the hero (.gp-stage), easing toward the pointer
// Touch devices have no pointer to follow, so they keep the hero light at its resting spot.
export default function EnergyLayer() {
  const bar = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-fun', '')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    let scrollFrame = 0
    const onScroll = () => {
      if (scrollFrame) return
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0
        const max = root.scrollHeight - window.innerHeight
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        if (bar.current) bar.current.style.transform = `scaleX(${progress})`
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    let onMove = null
    let stageFrame = 0
    if (!reduced && finePointer) {
      const stage = document.querySelector('.gp-stage')
      const pos = { x: 0, y: 0, tx: 0, ty: 0, ready: false }

      const step = () => {
        stageFrame = 0
        pos.x += (pos.tx - pos.x) * 0.12
        pos.y += (pos.ty - pos.y) * 0.12
        stage?.style.setProperty('--mx', `${pos.x.toFixed(1)}px`)
        stage?.style.setProperty('--my', `${pos.y.toFixed(1)}px`)
        if (Math.abs(pos.tx - pos.x) > 0.5 || Math.abs(pos.ty - pos.y) > 0.5) stageFrame = requestAnimationFrame(step)
      }

      onMove = (event) => {
        const lit = event.target instanceof Element ? event.target.closest('[data-lit]') : null
        if (lit) {
          const rect = lit.getBoundingClientRect()
          lit.style.setProperty('--mx', `${event.clientX - rect.left}px`)
          lit.style.setProperty('--my', `${event.clientY - rect.top}px`)
        }
        if (stage && event.target instanceof Element && stage.contains(event.target)) {
          const rect = stage.getBoundingClientRect()
          pos.tx = event.clientX - rect.left
          pos.ty = event.clientY - rect.top
          if (!pos.ready) {
            pos.x = pos.tx
            pos.y = pos.ty
            pos.ready = true
          }
          if (!stageFrame) stageFrame = requestAnimationFrame(step)
        }
      }
      document.addEventListener('pointermove', onMove, { passive: true })
    }

    return () => {
      root.removeAttribute('data-fun')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (onMove) document.removeEventListener('pointermove', onMove)
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      if (stageFrame) cancelAnimationFrame(stageFrame)
    }
  }, [])

  return <div ref={bar} aria-hidden="true" className="gp-progress" />
}
