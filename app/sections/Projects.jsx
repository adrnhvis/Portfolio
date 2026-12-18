import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { PROJECTS } from '../data/projects.js'

export default function Projects({ t }) {
  const p = t.projects

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          index="03"
          label={p.label}
          title={p.title}
          intro={p.intro}
          titleId="projects-title"
        />

        <div className="projects__list">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              copy={p}
              t={t}
            />
          ))}
        </div>

        <p className="projects__footnote mono" data-reveal>
          {p.previewDisclaimer}
        </p>
      </div>
    </section>
  )
}
