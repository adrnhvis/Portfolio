import { useCallback, useEffect, useState } from 'react'
import { SITE } from '../data/site.js'

const THEME_COLOR = {
  light: '#f5f3ee',
  dark: '#0b0d10',
}

function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

/**
 * Light is the default for new visitors. The chosen theme is stored in
 * localStorage under `adrian-theme` and applied to <html data-theme>.
 */
export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    const meta = document.getElementById('meta-theme-color')
    if (meta) meta.setAttribute('content', THEME_COLOR[theme])
    try {
      localStorage.setItem(SITE.themeKey, theme)
    } catch {
      /* storage can be unavailable (private mode) — the theme still works */
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}
