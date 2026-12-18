import SectionHeading from '../components/SectionHeading.jsx'

export default function About({ t }) {
  const a = t.about

  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading
          index="01"
          label={a.label}
          title={a.title}
          titleId="about-title"
        />

        <div className="about__layout">
          <div className="about__story">
            <p className="about__lead" data-reveal>
              {a.lead}
            </p>
            {a.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 32)}
                className="about__paragraph"
                data-reveal
                style={{ '--reveal-delay': `${80 + index * 70}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="about__focus" aria-labelledby="about-focus-title">
            <h3 className="about__block-title mono" id="about-focus-title" data-reveal>
              <span className="about__block-bullet" aria-hidden="true" />
              {a.focusTitle}
            </h3>
            <ol className="focus-list">
              {a.focus.map((item, index) => (
                <li
                  key={item.title}
                  className="focus-item"
                  data-reveal
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
                  <span className="focus-item__num mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="focus-item__body">
                    <h4 className="focus-item__title">{item.title}</h4>
                    <p className="focus-item__desc">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="about__details">
          <div className="detail-block" aria-labelledby="about-education-title" data-reveal>
            <h3 className="about__block-title mono" id="about-education-title">
              <span className="about__block-bullet about__block-bullet--green" aria-hidden="true" />
              {a.educationTitle}
            </h3>
            <ul className="edu-list">
              {a.education.map((entry) => (
                <li className="edu-item" key={entry.school}>
                  <div className="edu-item__head">
                    <span className="edu-item__badge mono">{entry.badge}</span>
                    <h4 className="edu-item__school">{entry.school}</h4>
                  </div>
                  <p className="edu-item__program">{entry.program}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-block" aria-labelledby="about-languages-title" data-reveal style={{ '--reveal-delay': '100ms' }}>
            <h3 className="about__block-title mono" id="about-languages-title">
              <span className="about__block-bullet about__block-bullet--blue" aria-hidden="true" />
              {a.languagesTitle}
            </h3>
            <ul className="lang-list">
              {a.languages.map((language) => (
                <li className="lang-item" key={language.name}>
                  <div className="lang-item__head">
                    <h4 className="lang-item__name">{language.name}</h4>
                    <span className={`lang-item__level lang-item__level--${language.tone} mono`}>
                      {language.level}
                    </span>
                  </div>
                  <p className="lang-item__detail">{language.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
