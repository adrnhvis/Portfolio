import { useCallback, useEffect, useState } from 'react'
import { CONTENT } from '../data/content.js'
import { SITE } from '../data/site.js'

function readLang() {
  try {
    const stored = localStorage.getItem(SITE.langKey)
    if (stored === 'id' || stored === 'en') return stored
  } catch {
    /* storage can be unavailable (private mode) */
  }
  return SITE.defaultLang
}

function setMeta(attribute, key, content) {
  const el = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (el) el.setAttribute('content', content)
}

/**
 * Indonesian is the default language. The choice is stored in localStorage
 * under `adrian-lang` and switched without reloading the page.
 */
export function useLanguage() {
  const [lang, setLangState] = useState(readLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(SITE.langKey, lang)
    } catch {
      /* ignore */
    }

    const copy = CONTENT[lang]
    document.title = copy.meta.title
    setMeta('name', 'description', copy.meta.description)
    setMeta('property', 'og:title', copy.meta.title)
    setMeta('property', 'og:description', copy.meta.ogDescription)
    setMeta('property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US')
    setMeta('name', 'twitter:title', copy.meta.title)
    setMeta('name', 'twitter:description', copy.meta.ogDescription)
  }, [lang])

  const setLang = useCallback((next) => {
    if (next === 'id' || next === 'en') setLangState(next)
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === 'id' ? 'en' : 'id'))
  }, [])

  return { lang, setLang, toggleLang, t: CONTENT[lang] }
}
