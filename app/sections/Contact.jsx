import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { SITE } from '../data/site.js'
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconMail,
} from '../components/Icons.jsx'

export default function Contact({ t }) {
  const c = t.contact
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(0)

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current)
  }, [])

  const handleCopy = async () => {
    let copied = false

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SITE.email)
        copied = true
      }
    } catch {
      copied = false
    }

    if (!copied) {
      try {
        const area = document.createElement('textarea')
        area.value = SITE.email
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.top = '0'
        area.style.left = '-9999px'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        copied = document.execCommand('copy')
        document.body.removeChild(area)
      } catch {
        copied = false
      }
    }

    setStatus(copied ? 'copied' : 'error')
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setStatus('idle'), 3200)
  }

  const statusMessage =
    status === 'copied' ? c.copied : status === 'error' ? c.copyError : ''

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <span className="contact__glow" aria-hidden="true" data-parallax-speed="0.045" />

      <div className="container">
        <SectionHeading
          index="06"
          label={c.label}
          title={c.title}
          titleId="contact-title"
        />

        <div className="contact__grid">
          <div className="contact__main" data-reveal>
            <p className="contact__lead">{c.lead}</p>

            <div className="contact__email-block">
              <span className="contact__label mono">{c.emailLabel}</span>
              <a className="contact__email" href={`mailto:${SITE.email}`}>
                <span>{SITE.email}</span>
                <IconArrowUpRight className="contact__email-icon" size={30} />
              </a>
            </div>

            <div className="contact__actions">
              <a className="btn btn--dark" href={`mailto:${SITE.email}`}>
                <IconMail className="btn__icon btn__icon--left" size={17} />
                <span>{c.sendEmail}</span>
              </a>
              <button
                type="button"
                className={`btn btn--line contact__copy ${status === 'copied' ? 'is-copied' : ''}`}
                onClick={handleCopy}
              >
                {status === 'copied' ? (
                  <IconCheck className="btn__icon btn__icon--left" size={17} />
                ) : (
                  <IconCopy className="btn__icon btn__icon--left" size={17} />
                )}
                <span>{c.copyEmail}</span>
              </button>
            </div>

            <p className="contact__status mono" role="status" aria-live="polite">
              {statusMessage || '\u00A0'}
            </p>
            <p className="contact__note">{c.note}</p>
          </div>

          <aside
            className="contact__socials"
            aria-labelledby="contact-social-title"
            data-reveal
            style={{ '--reveal-delay': '120ms' }}
          >
            <h3 className="contact__social-title mono" id="contact-social-title">
              {c.socialTitle}
            </h3>
            <ul className="contact__social-list">
              {SITE.socials.map((social) => (
                <li key={social.key}>
                  <a
                    className="contact__social-link"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact__social-name">{social.label}</span>
                    <span className="contact__social-handle mono">{social.handle}</span>
                    <IconArrowUpRight className="contact__social-icon" size={20} />
                    <span className="sr-only"> ({t.a11y.opensNewTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
