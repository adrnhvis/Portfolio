import { useCallback, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { IconExpand } from '../components/Icons.jsx'
import { CERTIFICATES } from '../data/certificates.js'

export default function Certificates({ t, lang }) {
  const c = t.certificates
  const [openIndex, setOpenIndex] = useState(null)

  const closeLightbox = useCallback(() => setOpenIndex(null), [])
  const navigateLightbox = useCallback((next) => setOpenIndex(next), [])

  return (
    <section
      id="certificates"
      className="section certificates"
      aria-labelledby="certificates-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          index="05"
          label={c.label}
          title={c.title}
          intro={c.intro}
          titleId="certificates-title"
        />

        <ul className="cert-grid">
          {CERTIFICATES.map((cert, index) => (
            <li
              key={cert.id}
              className={`cert-item ${cert.feature ? 'cert-item--feature' : ''}`}
              data-reveal
              style={{ '--reveal-delay': `${(index % 3) * 80}ms` }}
            >
              <button
                type="button"
                className="cert-card"
                onClick={() => setOpenIndex(index)}
                aria-haspopup="dialog"
                aria-label={`${c.openLabel} ${cert.title[lang]}`}
              >
                <span className="cert-card__frame">
                  <span className="cert-card__canvas">
                    <img
                      className={`cert-card__img ${cert.rotated ? 'is-rotated' : ''}`}
                      src={cert.file}
                      width={cert.width}
                      height={cert.height}
                      alt={cert.alt[lang]}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </span>
                  <span className="cert-card__zoom" aria-hidden="true">
                    <IconExpand size={15} />
                    {c.zoomHint}
                  </span>
                </span>

                <span className="cert-card__meta">
                  <span className="cert-card__index mono">{cert.index}</span>
                  <span className="cert-card__date mono">{cert.date[lang]}</span>
                </span>
                <span className="cert-card__title">{cert.title[lang]}</span>
                <span className="cert-card__issuer">{cert.issuer[lang]}</span>
              </button>
            </li>
          ))}
        </ul>

        <Lightbox
          items={CERTIFICATES}
          index={openIndex}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
          lang={lang}
          labels={c}
          lightbox={t.lightbox}
        />
      </div>
    </section>
  )
}
