import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view so the navigation can highlight
 * the matching link. Scroll handling is throttled with requestAnimationFrame
 * and only triggers a React render when the active section actually changes.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let rafId = 0

    const compute = () => {
      rafId = 0
      const marker = window.scrollY + Math.min(window.innerHeight * 0.4, 380)
      let current = ids[0]

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = id
      }

      const doc = document.documentElement
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = ids[ids.length - 1]
      }

      setActive((previous) => (previous === current ? previous : current))
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [ids])

  return active
}
