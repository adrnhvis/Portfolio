import { useEffect } from 'react'

/**
 * Lightweight, selective parallax.
 *
 * Any element with `data-parallax-speed="0.05"` gets a `--parallax-y` custom
 * property written from a single requestAnimationFrame loop on scroll. Offsets
 * are based on layout positions (offsetTop), so reading them does not fight
 * with the transform being applied.
 *
 * Disabled entirely on screens below 1024px, on coarse pointers, and when the
 * user prefers reduced motion.
 */
export function useParallax() {
  useEffect(() => {
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wideMq = window.matchMedia('(min-width: 1024px) and (pointer: fine)')

    let items = []
    let rafId = 0
    let active = false
    let resizeObserver = null

    const documentTop = (el) => {
      let top = 0
      let node = el
      while (node) {
        top += node.offsetTop
        node = node.offsetParent
      }
      return top
    }

    const measure = () => {
      items = Array.from(document.querySelectorAll('[data-parallax-speed]')).map((el) => ({
        el,
        speed: Number.parseFloat(el.dataset.parallaxSpeed || '0') || 0,
        top: documentTop(el),
        height: el.offsetHeight,
      }))
    }

    const update = () => {
      rafId = 0
      if (!active) return
      const viewport = window.innerHeight
      const viewCenter = window.scrollY + viewport / 2
      for (const item of items) {
        const delta = viewCenter - (item.top + item.height / 2)
        if (Math.abs(delta) > viewport * 1.8) continue
        const y = Math.max(-150, Math.min(150, delta * item.speed))
        item.el.style.setProperty('--parallax-y', `${y.toFixed(2)}px`)
      }
    }

    const requestUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    const onResize = () => {
      if (!active) return
      measure()
      requestUpdate()
    }

    const enable = () => {
      active = true
      measure()
      window.addEventListener('scroll', requestUpdate, { passive: true })
      window.addEventListener('resize', onResize)
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(onResize)
        resizeObserver.observe(document.body)
      }
      requestUpdate()
    }

    const disable = () => {
      if (!active) return
      active = false
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', onResize)
      if (resizeObserver) {
        resizeObserver.disconnect()
        resizeObserver = null
      }
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
      items.forEach(({ el }) => el.style.removeProperty('--parallax-y'))
    }

    const sync = () => {
      const shouldRun = wideMq.matches && !reduceMq.matches
      if (shouldRun && !active) enable()
      else if (!shouldRun && active) disable()
    }

    sync()
    reduceMq.addEventListener('change', sync)
    wideMq.addEventListener('change', sync)

    return () => {
      disable()
      reduceMq.removeEventListener('change', sync)
      wideMq.removeEventListener('change', sync)
    }
  }, [])
}
