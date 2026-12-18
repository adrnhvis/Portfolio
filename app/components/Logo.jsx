import { SITE } from '../data/site.js'

/**
 * Renders the provided logo (`data/logo/adrian-logo.svg`) as a CSS mask so the
 * mark takes `currentColor` and stays readable in both light and dark themes.
 * The original SVG file is never modified.
 */
export default function Logo({ className = '', decorative = false, ...rest }) {
  const style = { '--logo-src': `url("${SITE.logo}")` }

  if (decorative) {
    return (
      <span
        className={`logo-mark ${className}`}
        style={style}
        aria-hidden="true"
        {...rest}
      />
    )
  }

  return (
    <span
      className={`logo-mark ${className}`}
      style={style}
      role="img"
      aria-label={SITE.name}
      {...rest}
    />
  )
}
