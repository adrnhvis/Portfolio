import SectionHeading from '../components/SectionHeading.jsx'

export default function Experience({ t }) {
  const e = t.experience

  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          index="04"
          label={e.label}
          title={e.title}
          titleId="experience-title"
        />

        <div className="exp__grid">
          <div className="exp__main">
            <p className="exp__intro" data-reveal>
              {e.intro}
            </p>

            <div className="exp__role" data-reveal style={{ '--reveal-delay': '90ms' }}>
              <div className="exp__role-bar" aria-hidden="true" />
              <div className="exp__role-body">
                <div className="exp__role-meta">
                  <span className="exp__role-label mono">{e.roleLabel}</span>
                  <span className="exp__role-context mono">{e.context}</span>
                </div>
                <h3 className="exp__role-title">{e.role}</h3>
                <p className="exp__role-type mono">{e.type}</p>
                <p className="exp__desc">{e.description}</p>
              </div>
            </div>
          </div>

          <aside
            className="exp__aside"
            aria-labelledby="experience-skills-title"
            data-reveal
            style={{ '--reveal-delay': '160ms' }}
          >
            <h3 className="exp__aside-title mono" id="experience-skills-title">
              {e.skillsTitle}
            </h3>
            <ul className="exp__skills">
              {e.skills.map((skill, index) => (
                <li className="exp__skill" key={skill.title}>
                  <span className="exp__skill-num serif-em" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="exp__skill-body">
                    <h4 className="exp__skill-title">{skill.title}</h4>
                    <p className="exp__skill-desc">{skill.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
