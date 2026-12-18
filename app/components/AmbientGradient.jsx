import { useEffect, useRef } from 'react'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

/**
 * Ambient blue + green gradient that follows the pointer.
 *
 * - Two soft radial gradients (CSS pseudo-elements) are positioned with the
 *   `--ax/--ay` and `--gx/--gy` custom properties.
 * - Coordinates are eased inside a requestAnimationFrame loop: the blue light
 *   tracks the pointer closely while the green one trails behind, so it feels
 *   like light rather than an object chasing the cursor.
 * - No React state is touched while the pointer moves, so there are no
 *   re-renders. No canvas, no WebGL and no custom cursor.
 * - Never attached on touch / coarse pointers, and removed for users who
 *   prefer reduced motion.
 */
export default function AmbientGradient() {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const fineMq = window.matchMedia(FINE_POINTER)
    const reduceMq = window.matchMedia(REDUCED_MOTION)

    let listening = false
    let rafId = 0
    let target = null
    let blue = null
    let green = null
    let written = { ax: null, ay: null, gx: null, gy: null }

    const round = (value) => Math.round(value * 10) / 10

    const write = () => {
      if (!blue || !green) return
      const values = {
        ax: round(blue.x),
        ay: round(blue.y),
        gx: round(green.x),
        gy: round(green.y),
      }
      for (const key of Object.keys(values)) {
        if (written[key] !== values[key]) {
          node.style.setProperty(`--${key}`, `${values[key]}px`)
          written[key] = values[key]
        }
      }
    }

    const tick = () => {
      rafId = 0
      if (!target || !blue || !green) return

      let moving = false

      const ease = (point, factor) => {
        const dx = target.x - point.x
        const dy = target.y - point.y
        if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
          point.x += dx * factor
          point.y += dy * factor
          return true
        }
        point.x = target.x
        point.y = target.y
        return false
      }

      if (ease(blue, 0.17)) moving = true
      if (ease(green, 0.055)) moving = true

      write()
      if (moving) rafId = requestAnimationFrame(tick)
    }

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    const isPointerEvent = (event) =>
      !event.pointerType || event.pointerType === 'mouse' || event.pointerType === 'pen'

    const onPointerMove = (event) => {
      if (!isPointerEvent(event)) return
      const x = event.clientX
      const y = event.clientY

      if (!target) {
        target = { x, y }
        blue = { x, y }
        green = { x, y }
        write()
      } else {
        target.x = x
        target.y = y
      }

      node.classList.add('is-active')
      schedule()
    }

    const onPointerLeave = () => node.classList.remove('is-active')

    const onPointerEnter = (event) => {
      if (!isPointerEvent(event) || !target) return
      node.classList.add('is-active')
      schedule()
    }

    const onWindowBlur = () => node.classList.remove('is-active')

    const startListening = () => {
      if (listening) return
      listening = true
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.documentElement.addEventListener('pointerenter', onPointerEnter, {
        passive: true,
      })
      document.documentElement.addEventListener('pointerleave', onPointerLeave)
      window.addEventListener('blur', onWindowBlur)
    }

    const stopListening = () => {
      if (!listening) return
      listening = false
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerenter', onPointerEnter)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('blur', onWindowBlur)
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
      target = null
      blue = null
      green = null
      written = { ax: null, ay: null, gx: null, gy: null }
      node.classList.remove('is-active')
      node.style.removeProperty('--ax')
      node.style.removeProperty('--ay')
      node.style.removeProperty('--gx')
      node.style.removeProperty('--gy')
    }

    const sync = () => {
      if (fineMq.matches && !reduceMq.matches) startListening()
      else stopListening()
    }

    sync()
    fineMq.addEventListener('change', sync)
    reduceMq.addEventListener('change', sync)

    return () => {
      stopListening()
      fineMq.removeEventListener('change', sync)
      reduceMq.removeEventListener('change', sync)
    }
  }, [])

  return <div ref={ref} className="ambient" aria-hidden="true" />
}
