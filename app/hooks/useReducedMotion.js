import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function getInitial() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(QUERY).matches
}

/**
 * Tracks the user's reduced-motion preference and keeps it in sync when the
 * setting changes while the page is open.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(getInitial)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = (event) => setReduced(event.matches)
    setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}
