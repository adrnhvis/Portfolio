import { useCallback, useEffect, useRef, useState } from 'react'

import AmbientGradient from './components/AmbientGradient.jsx'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'

import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import TechStack from './sections/TechStack.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Certificates from './sections/Certificates.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

import { useTheme } from './hooks/useTheme.js'
import { useLanguage } from './hooks/useLanguage.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'
import { useReveal } from './hooks/useReveal.js'
import { useParallax } from './hooks/useParallax.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { SITE } from './data/site.js'

/* Intro timeline (milliseconds) — total ≈ 2.55s, inside the 2–3s target. */
const INTRO_EXIT_AT = 1950
const INTRO_LEAVE_MS = 600

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  if (typeof window.matchMedia !== 'function') return true
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const reducedMotion = useReducedMotion()

  const [introPhase, setIntroPhase] = useState(() =>
    shouldPlayIntro() ? 'playing' : 'done',
  )
  const [menuOpen, setMenuOpen] = useState(false)

  const active = useActiveSection(SITE.sections)
  const mainRef = useRef(null)
  const wasIntroActive = useRef(introPhase !== 'done')

  useReveal()
  useParallax()

  const introActive = introPhase !== 'done'
  const entered = introPhase !== 'playing'
  const pageLocked = introPhase === 'playing' || menuOpen

  /* Intro timeline: playing → leaving (curtain lifts) → done. */
  useEffect(() => {
    if (introPhase === 'playing') {
      const timer = window.setTimeout(() => setIntroPhase('leaving'), INTRO_EXIT_AT)
      return () => window.clearTimeout(timer)
    }
    if (introPhase === 'leaving') {
      const timer = window.setTimeout(() => setIntroPhase('done'), INTRO_LEAVE_MS)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [introPhase])

  /* If reduced motion is turned on while the intro is running, finish it now. */
  useEffect(() => {
    if (reducedMotion && introPhase !== 'done') setIntroPhase('done')
  }, [reducedMotion, introPhase])

  /* Lock page scrolling while the intro is playing or the mobile menu is open. */
  useEffect(() => {
    document.documentElement.classList.toggle('scroll-locked', pageLocked)
    return () => document.documentElement.classList.remove('scroll-locked')
  }, [pageLocked])

  /* Move keyboard focus to <main> once the intro has stepped aside. */
  useEffect(() => {
    if (introPhase !== 'playing' && wasIntroActive.current) {
      wasIntroActive.current = false
      const timer = window.setTimeout(() => {
        mainRef.current?.focus({ preventScroll: true })
      }, 0)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [introPhase])

  const skipIntro = useCallback(() => setIntroPhase('done'), [])
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const year = new Date().getFullYear()

  return (
    <>
      <AmbientGradient />

      {introActive ? (
        <Intro phase={introPhase} onSkip={skipIntro} t={t.intro} />
      ) : null}

      <div className={`app ${entered ? 'is-entered' : ''}`}>
        <div inert={introActive}>
          <Header
            t={t}
            lang={lang}
            setLang={setLang}
            theme={theme}
            toggleTheme={toggleTheme}
            active={active}
            menuOpen={menuOpen}
            onToggleMenu={toggleMenu}
            onCloseMenu={closeMenu}
          />
        </div>

        <main
          id="main"
          ref={mainRef}
          className="site-main"
          tabIndex={-1}
          inert={pageLocked}
        >
          <Hero t={t} year={year} />
          <About t={t} />
          <TechStack t={t} />
          <Projects t={t} />
          <Experience t={t} />
          <Certificates t={t} lang={lang} />
          <Contact t={t} />
        </main>

        <Footer t={t} year={year} inert={pageLocked} />
      </div>
    </>
  )
}
