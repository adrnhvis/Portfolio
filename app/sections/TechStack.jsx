import SectionHeading from '../components/SectionHeading.jsx'

export default function TechStack({ t }) {
  const s = t.stack

  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading
          index="02"
          label={s.label}
          title={s.title}
          intro={s.intro}
          titleId="stack-title"
        />

        <div className="stack__core">
          <div className="stack__core-head" data-reveal>
            <h3 className="stack__subtitle">{s.coreTitle}</h3>
            <span className="stack__badge mono">
              <span className="stack__badge-dot" aria-hidden="true" />
              {s.coreBadge}
            </span>
          </div>

          <ol className="core-list">
            {s.core.map((item, index) => (
              <li
                key={item.name}
                className="core-row"
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <span className="core-row__num mono">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="core-row__name">{item.name}</h4>
                <div className="core-row__info">
                  <span className="core-row__kind mono">{item.kind}</span>
                  <p className="core-row__desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="stack__other">
          <h3 className="stack__subtitle stack__subtitle--other" data-reveal>
            {s.otherTitle}
          </h3>
          <ul className="other-grid">
            {s.other.map((item, index) => (
              <li
                key={item.name}
                className="other-item"
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <span className="other-item__num mono">
                  A{String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="other-item__name">{item.name}</h4>
                <p className="other-item__desc">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
