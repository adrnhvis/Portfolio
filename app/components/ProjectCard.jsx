import { useId, useState } from 'react'
import ProjectPreview from './ProjectPreview.jsx'
import {
  IconArrowUpRight,
  IconCheck,
  IconPlus,
} from './Icons.jsx'

export default function ProjectCard({ project, index, copy, t }) {
  const [open, setOpen] = useState(false)
  const detailId = useId()
  const item = copy.items[project.id]
  const preview = copy.previews[project.id]
  const flip = index % 2 === 1

  return (
    <article
      className={`project ${flip ? 'project--flip' : ''}`}
      aria-labelledby={`project-${project.id}-title`}
    >
      <div className="project__visual" data-reveal>
        <div className="project__visual-inner">
          <span className="project__visual-shadow" aria-hidden="true" />
          <ProjectPreview
            variant={project.id}
            project={item}
            preview={preview}
            labels={copy}
          />
        </div>
      </div>

      <div className="project__body" data-reveal style={{ '--reveal-delay': '110ms' }}>
        <div className="project__head">
          <span className="project__index mono">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="project__category mono">{item.category}</span>
        </div>

        <h3 className="project__title" id={`project-${project.id}-title`}>
          {item.title}
        </h3>

        <p className="project__summary">{item.summary}</p>

        <p className="project__status">
          <span className="status-badge">
            <span className="status-badge__dot" aria-hidden="true" />
            <span className="sr-only">{copy.statusLabel}: </span>
            {item.status}
          </span>
        </p>

        <div className="project__features">
          <h4 className="project__label mono">{copy.featuresLabel}</h4>
          <ul className="project__feature-list">
            {item.features.map((feature, featureIndex) => (
              <li key={feature} style={{ '--fi': featureIndex }}>
                <IconCheck className="project__check" size={15} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="project__tech">
          <h4 className="project__label mono">{copy.techLabel}</h4>
          <ul className="tag-list">
            {item.tech.map((tech) => (
              <li className="tag" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="project__actions">
          {item.repo ? (
            <a
              className="btn btn--dark"
              href={item.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{copy.repoLabel}</span>
              <IconArrowUpRight className="btn__icon" size={17} />
              <span className="sr-only"> ({t.a11y.opensNewTab})</span>
            </a>
          ) : null}

          <button
            type="button"
            className={`btn btn--line project__detail-toggle ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls={detailId}
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? copy.detailClose : copy.detailOpen}</span>
            <IconPlus className="btn__icon project__detail-icon" size={16} />
          </button>
        </div>

        <div
          id={detailId}
          className={`project__detail ${open ? 'is-open' : ''}`}
          aria-hidden={!open}
        >
          <div className="project__detail-clip">
            <div className="project__note">
              <p className="project__label mono">{copy.noteLabel}</p>
              <p>{item.note}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
