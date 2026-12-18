import { useEffect, useRef } from 'react'
import Logo from './Logo.jsx'

/**
 * Fullscreen logo intro. Shown on every full page load.
 *
 * Timeline (driven by App):
 *   0 ms      → overlay visible, logo animates in, grows, then scales up
 *   1950 ms   → `phase` becomes "leaving": overlay slides up, hero enters
 *   2550 ms   → overlay unmounts and the page becomes interactive
 *
 * Skip button is focused on mount; Escape also skips. The overlay uses
 * `role="dialog"` / `aria-modal` and the rest of the page is marked `inert`
 * from App while it is open, so keyboard focus never lands behind it.
 */
export default function Intro({ phase, onSkip, t }) {
  const skipRef = useRef(null)
  const leaving = phase === 'leaving'

  useEffect(() => {
    skipRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onSkip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onSkip])

  return (
    <div
      className={`intro ${leaving ? 'intro--leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t.label}
      inert={leaving}
    >
      <div className="intro__wash" aria-hidden="true" />

      <p className="intro__top mono" aria-hidden="true">
        <span className="intro__dot" />
        {t.tagline}
      </p>

      <div className="intro__center">
        <Logo className="intro__logo" decorative />
      </div>

      <div className="intro__bottom">
        <p className="intro__loading mono" aria-hidden="true">
          {t.loading}
          <span className="intro__dots">
            <i>.</i>
            <i>.</i>
            <i>.</i>
          </span>
        </p>
        <div className="intro__skip-wrap">
          <button
            ref={skipRef}
            type="button"
            className="intro__skip mono"
            onClick={onSkip}
          >
            {t.skip}
            <span className="intro__skip-key mono" aria-hidden="true">
              Esc
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
