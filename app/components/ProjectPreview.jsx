import { IconArrowDown, IconArrowRight } from './Icons.jsx'

/**
 * CSS-only concept preview for each project. These are deliberately labelled
 * "Project Preview" and never pretend to be real screenshots. Each preview is
 * a diagram of the features / flow described in the project copy.
 */
export default function ProjectPreview({ variant, project, preview, labels }) {
  const frameLabel = `${labels.previewLabel} — ${project.title}`

  return (
    <div className={`pv pv--${variant}`} role="img" aria-label={preview.alt}>
      <div className="pv__top" aria-hidden="true">
        <span className="pv__tag mono">
          <span className="pv__tag-dot" />
          {labels.previewLabel}
        </span>
        <span className="pv__top-meta mono">
          {variant === 'atur-duit' ? preview.status : null}
          {variant === 'sahabat' ? 'Kelurahan → Kecamatan → Kesra' : null}
          {variant === '9router' ? 'POST · /v1' : null}
        </span>
      </div>

      {variant === 'atur-duit' ? <AturDuitPreview preview={preview} /> : null}
      {variant === 'sahabat' ? <SahabatPreview preview={preview} /> : null}
      {variant === '9router' ? <RouterPreview preview={preview} /> : null}

      <p className="pv__foot mono" aria-hidden="true">
        {preview.foot}
      </p>
    </div>
  )
}

function AturDuitPreview({ preview }) {
  return (
    <div className="pv__board" aria-hidden="true">
      <span className="pv__glow pv__glow--a" data-parallax-speed="0.035" />
      <div className="pv__duit">
        <div className="pv__duit-head">
          <span className="pv__kicker mono">{preview.fundsKicker}</span>
          <span className="pv__offline mono">
            <i />
            offline
          </span>
        </div>
        <div className="pv__funds">
          {preview.funds.map((fund, index) => (
            <div className="pv__fund" key={fund}>
              <span className="pv__fund-index mono">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="pv__fund-name">{fund}</span>
              <span className="pv__fund-line" />
            </div>
          ))}
          <span className="pv__swap">
            <span aria-hidden="true">⇄</span>
          </span>
        </div>
      </div>
      <ul className="pv__chips">
        {preview.chips.map((chip, index) => (
          <li className="pv__chip" key={chip} style={{ '--d': index }}>
            {chip}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SahabatPreview({ preview }) {
  return (
    <div className="pv__board" aria-hidden="true">
      <span className="pv__glow pv__glow--b" data-parallax-speed="0.03" />
      <div className="pv__sahabat">
        <div className="pv__sahabat-head">
          <span className="pv__kicker mono">{preview.kicker}</span>
          <span className="pv__role mono">{preview.roleLabel}</span>
        </div>
        <ol className="pv__steps">
          {preview.steps.map((step, index) => (
            <li className="pv__step" key={step.name} style={{ '--i': index }}>
              <span className="pv__step-num mono">{step.stage}</span>
              <span className="pv__step-name">{step.name}</span>
              {index < preview.steps.length - 1 ? (
                <span className="pv__step-arrow">
                  <IconArrowRight size={16} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="pv__kmeans">
          <span className="pv__kmeans-title mono">{preview.kmeansTitle}</span>
          <p className="pv__kmeans-note">{preview.kmeansNote}</p>
        </div>
      </div>
    </div>
  )
}

function RouterPreview({ preview }) {
  return (
    <div className="pv__board" aria-hidden="true">
      <span className="pv__glow pv__glow--c" data-parallax-speed="0.04" />
      <div className="pv__router">
        <div className="pv__request mono">{preview.request}</div>
        <IconArrowDown className="pv__route-arrow" size={18} />
        <div className="pv__gateway">
          <span className="pv__gateway-name">{preview.gateway}</span>
          <span className="pv__gateway-sub mono">{preview.gatewaySub}</span>
        </div>
        <div className="pv__fan">
          <i />
          <i />
          <i />
        </div>
        <div className="pv__upstreams">
          {[1, 2, 3].map((n) => (
            <span className="pv__upstream mono" key={n}>
              {preview.upstream} {String(n).padStart(2, '0')}
            </span>
          ))}
        </div>
      </div>
      <ul className="pv__chips">
        {preview.chips.map((chip, index) => (
          <li className="pv__chip" key={chip} style={{ '--d': index }}>
            {chip}
          </li>
        ))}
      </ul>
    </div>
  )
}
