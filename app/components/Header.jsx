import { useEffect, useRef } from 'react'
import { SITE } from '../data/site.js'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import { IconArrowUpRight, IconMail } from './Icons.jsx'

export default function Header({
  t,
  lang,
  setLang,
  theme,
  toggleTheme,
  active,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}) {
  const headerRef = useRef(null)
  const progressRef = useRef(null)
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)

  /* Header background state + reading-progress bar, updated outside React. */
  useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = 0
      const header = headerRef.current
      if (!header) return
      header.classList.toggle('is-scrolled', window.scrollY > 12)
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  /* Mobile menu: focus first link, close on Escape, auto-close on desktop. */
  useEffect(() => {
    if (!menuOpen) return undefined

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus({ preventScroll: true })
    }, 80)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMenu()
        menuButtonRef.current?.focus({ preventScroll: true })
      }
    }

    const wideMq = window.matchMedia('(min-width: 960px)')
    const onWide = (event) => {
      if (event.matches) onCloseMenu()
    }

    window.addEventListener('keydown', onKeyDown)
    wideMq.addEventListener('change', onWide)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      wideMq.removeEventListener('change', onWide)
    }
  }, [menuOpen, onCloseMenu])

  const handleMobileNav = (event, id) => {
    event.preventDefault()
    onCloseMenu()
    window.setTimeout(() => {
      const target = document.getElementById(id)
      if (!target) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      target.focus({ preventScroll: true })
      try {
        window.history.replaceState(null, '', `#${id}`)
      } catch {
        /* ignore */
      }
    }, 40)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skipToContent}
      </a>

      <header
        ref={headerRef}
        className={`site-header ${menuOpen ? 'is-menu-open' : ''}`}
      >
        <div className="site-header__inner container">
          <a
            className="brand"
            href="#home"
            aria-label={t.a11y.homeLink}
            onClick={(event) => {
              if (menuOpen) {
                event.preventDefault()
                handleMobileNav(event, 'home')
              }
            }}
          >
            <Logo className="brand__logo" />
            <span className="brand__tag mono" aria-hidden="true">
              {t.hero.edition}
            </span>
          </a>

          <nav className="primary-nav" aria-label={t.a11y.primaryNav}>
            <ul>
              {SITE.sections.map((id) => {
                const current = active === id
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className={`nav-link ${current ? 'is-active' : ''}`}
                      aria-current={current ? 'location' : undefined}
                    >
                      {t.nav[id]}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header-controls">
            <LanguageToggle lang={lang} onChange={setLang} labels={t.a11y} />
            <ThemeToggle theme={theme} onToggle={toggleTheme} labels={t.a11y} />
            <button
              ref={menuButtonRef}
              type="button"
              className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              onClick={onToggleMenu}
            >
              <span className="menu-toggle__box" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        inert={!menuOpen}
      >
        <div className="mobile-menu__inner container">
          <nav aria-label={t.a11y.mobileNav}>
            <ul className="mobile-menu__list">
              {SITE.sections.map((id, index) => (
                <li key={id} style={{ '--i': index }}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={`#${id}`}
                    className={`mobile-menu__link ${active === id ? 'is-active' : ''}`}
                    aria-current={active === id ? 'location' : undefined}
                    onClick={(event) => handleMobileNav(event, id)}
                  >
                    <span className="mobile-menu__num mono">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-menu__label">{t.nav[id]}</span>
                    <IconArrowUpRight className="mobile-menu__arrow" size={22} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__foot">
            <p className="mono mobile-menu__foot-title">{t.contact.socialTitle}</p>
            <ul className="mobile-menu__socials">
              {SITE.socials.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-menu__social-link"
                  >
                    {social.label}
                    <IconArrowUpRight size={14} />
                    <span className="sr-only"> ({t.a11y.opensNewTab})</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="mobile-menu__social-link">
                  <IconMail size={15} />
                  {SITE.email}
                </a>
              </li>
            </ul>
            <p className="mobile-menu__close-hint mono" aria-hidden="true">
              {t.a11y.closeMenuHint}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
