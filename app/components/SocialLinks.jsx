import { SITE } from '../data/site.js'
import { IconArrowUpRight } from './Icons.jsx'

export default function SocialLinks({ t, className = '', style }) {
  return (
    <ul className={`social-links ${className}`} style={style} aria-label={t.a11y.socials}>
      {SITE.socials.map((social) => (
        <li key={social.key}>
          <a
            className="social-links__link"
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{social.label}</span>
            <IconArrowUpRight className="social-links__icon" size={14} />
            <span className="sr-only"> ({t.a11y.opensNewTab})</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
