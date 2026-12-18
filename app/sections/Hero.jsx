import { SITE } from '../data/site.js'
import SocialLinks from '../components/SocialLinks.jsx'
import { IconArrowDown, IconArrowRight, IconArrowUpRight } from '../components/Icons.jsx'

export default function Hero({ t, year }) {
  const h = t.hero
  const lastLine = h.nameLines.length - 1

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero__orb" aria-hidden="true" data-parallax-speed="0.07" />
      <div className="hero__gridlines" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow mono hero-anim" style={{ '--d': '80ms' }}>
            <span className="hero__pulse" aria-hidden="true" />
            <span>{h.eyebrow}</span>
            <span className="hero__eyebrow-rule" aria-hidden="true" />
            <span className="hero__edition">
              {h.edition} / {year}
            </span>
          </p>

          <h1 className="hero__name" id="hero-title" aria-label={SITE.name}>
            {h.nameLines.map((line, index) => (
              <span
                key={line}
                className={`hero__name-line ${
                  index === lastLine ? 'hero__name-line--serif' : ''
                }`}
              >
                <span
                  className="hero__name-inner"
                  style={{ '--d': `${150 + index * 95}ms` }}
                >
                  {index === lastLine ? (
                    <em className="serif-em">{line}</em>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero__headline hero-anim" style={{ '--d': '480ms' }}>
            {h.headline.before}
            <em className="serif-em">{h.headline.em}</em>
            {h.headline.after}
          </p>

          <p className="hero__desc hero-anim" style={{ '--d': '570ms' }}>
            {h.description}
          </p>

          <div className="hero__actions hero-anim" style={{ '--d': '660ms' }}>
            <a className="btn btn--dark" href="#projects">
              <span>{h.ctaPrimary}</span>
              <IconArrowRight className="btn__icon" size={17} />
            </a>
            <a className="btn btn--line" href="#contact">
              <span>{h.ctaSecondary}</span>
              <IconArrowUpRight className="btn__icon" size={17} />
            </a>
          </div>

          <SocialLinks
            t={t}
            className="hero__socials hero-anim"
            style={{ '--d': '780ms' }}
          />
        </div>

        <div className="hero__visual">
          <div className="hero__figure hero-anim" style={{ '--d': '300ms' }}>
            <span
              className="hero__slab"
              aria-hidden="true"
              data-parallax-speed="0.03"
            />
            <span
              className="hero__side-note mono"
              aria-hidden="true"
              data-parallax-speed="0.02"
            >
              {h.sideNote}
            </span>

            <figure className="hero__photo-frame">
              <img
                className="hero__photo"
                src={SITE.photo.src}
                width={SITE.photo.width}
                height={SITE.photo.height}
                alt={t.a11y.heroPhotoAlt}
                fetchPriority="high"
                decoding="async"
                draggable="false"
              />
              <figcaption className="hero__caption">
                <span className="hero__caption-top">
                  <span className="hero__caption-label mono">{h.captionLabel} / 01</span>
                  <span className="hero__caption-role mono">{h.captionRole}</span>
                </span>
                <span className="hero__caption-name">{SITE.name}</span>
              </figcaption>
            </figure>
          </div>

          <dl className="hero__facts hero-anim" style={{ '--d': '720ms' }}>
            <div className="hero__fact">
              <dt className="mono">{h.focusLabel}</dt>
              <dd>{h.focusValue}</dd>
            </div>
            <div className="hero__fact">
              <dt className="mono">{h.studyLabel}</dt>
              <dd>{h.studyValue}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="container hero__foot hero-anim" style={{ '--d': '800ms' }}>
        <a className="hero__scroll mono" href="#about">
          <span className="hero__scroll-text">{h.scrollHint}</span>
          <span className="hero__scroll-track" aria-hidden="true">
            <span className="hero__scroll-dot" />
          </span>
          <IconArrowDown size={14} />
        </a>
      </div>
    </section>
  )
}
