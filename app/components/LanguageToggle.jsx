export default function LanguageToggle({ lang, onChange, labels }) {
  return (
    <div className="lang-toggle" role="group" aria-label={labels.langGroup}>
      <button
        type="button"
        className={`lang-toggle__btn mono ${lang === 'id' ? 'is-active' : ''}`}
        aria-pressed={lang === 'id'}
        aria-label={labels.langId}
        onClick={() => onChange('id')}
      >
        ID
      </button>
      <span className="lang-toggle__divider" aria-hidden="true" />
      <button
        type="button"
        className={`lang-toggle__btn mono ${lang === 'en' ? 'is-active' : ''}`}
        aria-pressed={lang === 'en'}
        aria-label={labels.langEn}
        onClick={() => onChange('en')}
      >
        EN
      </button>
    </div>
  )
}
