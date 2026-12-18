import { useCallback, useEffect, useRef } from 'react'
import { IconChevronLeft, IconChevronRight, IconClose } from './Icons.jsx'

/**
 * Certificate modal built on the native <dialog> element:
 * - focus is trapped by the browser and restored on close
 * - Escape closes it (native cancel behaviour)
 * - ArrowLeft / ArrowRight move between certificates
 * - backdrop click closes it
 * Rotated photos (taken sideways) are turned upright with CSS only.
 */
export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
  lang,
  labels,
  lightbox,
}) {
  const dialogRef = useRef(null)
  const open = index !== null
  const safeIndex = index ?? 0
  const cert = items[safeIndex]
  const total = items.length

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (open) {
      if (!dialog.open) dialog.showModal()
      document.documentElement.classList.add('lightbox-open')
    } else if (dialog.open) {
      dialog.close()
    }

    return () => {
      document.documentElement.classList.remove('lightbox-open')
    }
  }, [open])

  const close = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    else onClose()
  }, [onClose])

  const go = useCallback(
    (delta) => {
      onNavigate((safeIndex + delta + total) % total)
    },
    [onNavigate, safeIndex, total],
  )

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }

  const handleBackdrop = (event) => {
    if (event.target === event.currentTarget) close()
  }

  const counter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(
    2,
    '0',
  )}`

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-desc"
      onClose={onClose}
      onClick={handleBackdrop}
      onKeyDown={handleKeyDown}
    >
      {open ? (
        <div className="lightbox__shell">
          <header className="lightbox__top">
            <div className="lightbox__heading">
              <p className="lightbox__count mono" aria-hidden="true">
                {counter}
              </p>
              <h2 className="lightbox__title" id="lightbox-title">
                {cert.title[lang]}
              </h2>
              <p className="lightbox__issuer">{cert.issuer[lang]}</p>
            </div>
            <button
              type="button"
              className="lightbox__close"
              onClick={close}
              aria-label={lightbox.close}
            >
              <IconClose size={22} />
            </button>
          </header>

          <div className="lightbox__stage">
            <figure className="lightbox__figure" key={cert.id}>
              <div className="lightbox__canvas">
                <img
                  className={`lightbox__img ${cert.rotated ? 'lightbox__img--rotated' : ''}`}
                  src={cert.file}
                  width={cert.width}
                  height={cert.height}
                  alt={cert.alt[lang]}
                  draggable="false"
                  decoding="async"
                />
              </div>
            </figure>

            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--prev"
              onClick={() => go(-1)}
              aria-label={lightbox.prev}
            >
              <IconChevronLeft size={24} />
            </button>
            <button
              type="button"
              className="lightbox__arrow lightbox__arrow--next"
              onClick={() => go(1)}
              aria-label={lightbox.next}
            >
              <IconChevronRight size={24} />
            </button>
          </div>

          <footer className="lightbox__bottom">
            <div className="lightbox__info" id="lightbox-desc">
              <p className="lightbox__desc">{cert.description[lang]}</p>
              <dl className="lightbox__meta">
                {cert.period ? (
                  <div className="lightbox__meta-item">
                    <dt className="mono">{labels.periodLabel}</dt>
                    <dd>{cert.period[lang]}</dd>
                  </div>
                ) : null}
                <div className="lightbox__meta-item">
                  <dt className="mono">{labels.dateLabel}</dt>
                  <dd>{cert.date[lang]}</dd>
                </div>
                <div className="lightbox__meta-item">
                  <dt className="mono">{labels.issuerLabel}</dt>
                  <dd>{cert.issuer[lang]}</dd>
                </div>
              </dl>
            </div>

            <div className="lightbox__side">
              <p className="lightbox__hint mono">{lightbox.hint}</p>
              <div className="lightbox__mobile-nav">
                <button
                  type="button"
                  className="lightbox__mobile-btn"
                  onClick={() => go(-1)}
                  aria-label={lightbox.prev}
                >
                  <IconChevronLeft size={20} />
                </button>
                <span className="lightbox__mobile-count mono" aria-live="polite">
                  {String(safeIndex + 1).padStart(2, '0')} {lightbox.counter}{' '}
                  {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="lightbox__mobile-btn"
                  onClick={() => go(1)}
                  aria-label={lightbox.next}
                >
                  <IconChevronRight size={20} />
                </button>
              </div>
            </div>
          </footer>
        </div>
      ) : null}
    </dialog>
  )
}
