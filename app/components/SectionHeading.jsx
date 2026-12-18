export default function SectionHeading({ index, label, title, intro, titleId }) {
  return (
    <header className="section-head" data-reveal>
      <div className="section-head__meta">
        <span className="section-head__index mono">{index}</span>
        <span className="section-head__line" aria-hidden="true" />
        <span className="section-head__label mono">{label}</span>
      </div>
      <div className="section-head__body">
        <h2 className="section-head__title" id={titleId}>
          {title.before}
          <em className="serif-em">{title.em}</em>
          {title.after}
        </h2>
        {intro ? <p className="section-head__intro">{intro}</p> : null}
      </div>
    </header>
  )
}
