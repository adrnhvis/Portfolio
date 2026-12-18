import Logo from '../components/Logo.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { IconArrowUp } from '../components/Icons.jsx'
import { SITE } from '../data/site.js'

export default function Footer({ t, year, inert = false }) {
  const f = t.footer

  return (
    <footer className="site-footer" inert={inert}>
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <Logo className="site-footer__logo" decorative />
            <div>
              <p className="site-footer__name">{SITE.name}</p>
              <p className="site-footer__role mono">{SITE.role}</p>
            </div>
          </div>
          <p className="site-footer__tagline">{f.tagline}</p>
          <SocialLinks t={t} className="site-footer__socials" />
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {SITE.name}. {f.rights}
          </p>
          <p>{f.builtWith}</p>
          <a className="site-footer__to-top mono" href="#home">
            <span>{f.backToTop}</span>
            <IconArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
