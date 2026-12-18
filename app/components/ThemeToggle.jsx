import { IconMoon, IconSun } from './Icons.jsx'

export default function ThemeToggle({ theme, onToggle, labels }) {
  const isDark = theme === 'dark'
  const label = isDark ? labels.themeToLight : labels.themeToDark

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle__stack" aria-hidden="true">
        <span className={`theme-toggle__icon ${!isDark ? 'is-active' : ''}`}>
          <IconSun size={18} />
        </span>
        <span className={`theme-toggle__icon ${isDark ? 'is-active' : ''}`}>
          <IconMoon size={18} />
        </span>
      </span>
    </button>
  )
}
