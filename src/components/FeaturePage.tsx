import type { ProjectFeature } from '../data/projectFeatures.mock'

type FeaturePageProps = {
  feature: ProjectFeature
  features: ProjectFeature[]
}

export function FeaturePage({ feature, features }: FeaturePageProps) {
  const currentIndex = features.findIndex(
    (entry) => entry.slug === feature.slug,
  )
  const previousFeature =
    currentIndex > 0 ? features[currentIndex - 1] : features[features.length - 1]
  const nextFeature =
    currentIndex < features.length - 1 ? features[currentIndex + 1] : features[0]

  return (
    <section className="feature-page">
      <div className="feature-page__hero">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <a href="#/">Home</a>
          <span>/</span>
          <span>{feature.title}</span>
        </nav>

        <p className="section-kicker">{feature.category}</p>
        <h1>{feature.title}</h1>
        <p className="feature-page__summary">{feature.description}</p>

        <div className="feature-page__hero-actions">
          {feature.solution && (
            <a className="button button--primary" href="#solution">
              View solution
            </a>
          )}
          <a className="button button--secondary" href="#switch-feature">
            Switch feature
          </a>
        </div>

        <div className="feature-page__hero-highlights">
          {feature.highlights.map((item) => (
            <div className="feature-page__highlight-card" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>

      <section className="feature-switcher" id="switch-feature">
        <div className="feature-switcher__header">
          <div>
            <p className="section-kicker">Switch Feature</p>
            <h2>Choose another module or stay on the current page</h2>
          </div>
          <p>
            The current page is clearly marked so you always know where you are
            and where you can move next.
          </p>
        </div>

        <div className="feature-switcher__list" role="list">
          {features.map((item) => {
            const isCurrent = item.slug === feature.slug

            return (
              <a
                aria-current={isCurrent ? 'page' : undefined}
                className={`feature-switcher__item ${isCurrent ? 'is-current' : ''}`}
                href={`#/features/${item.slug}`}
                key={item.id}
                role="listitem"
              >
                <span className="feature-switcher__item-category">
                  {item.category}
                </span>
                <strong>{item.title}</strong>
                <span className="feature-switcher__item-state">
                  {isCurrent ? 'Current page' : 'Open page'}
                </span>
              </a>
            )
          })}
        </div>
      </section>

      <div className="feature-page__body" id="overview">
        <article className="content-panel">
          <h2>Overview</h2>
          <p>{feature.overview}</p>

          <h2>Key capabilities</h2>
          <ul className="content-list">
            {feature.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>

        <aside className="content-panel content-panel--muted">
          <h2>Quick facts</h2>
          <dl className="stats-list">
            {feature.highlights.map((item) => (
              <div className="stats-list__item" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {feature.solution && (
        <section className="feature-solution" id="solution">
          <article className="content-panel feature-solution__intro">
            <p className="section-kicker">Recommended Solution</p>
            <h2>{feature.solution.title}</h2>
            <p>{feature.solution.summary}</p>
          </article>

          <div className="feature-solution__grid">
            {feature.solution.pillars.map((pillar, index) => (
              <article className="feature-solution__card" key={pillar.title}>
                <span className="feature-solution__step">
                  Step {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="feature-page__sections">
        {feature.sections.map((section) => (
          <article className="content-panel" key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>

      <section className="feature-page__sections" id="outcomes">
        <article className="content-panel">
          <h2>Expected outcomes</h2>
          <ul className="content-list">
            {feature.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </article>

        <article className="content-panel">
          <h2>Continue exploring</h2>
          <p>
            Return to the home page or create a demo account to review the other
            healthcare modules in this frontend-only website.
          </p>
          <div className="feature-page__pager">
            <a
              className="feature-page__pager-link"
              href={`#/features/${previousFeature.slug}`}
            >
              <span>Previous feature</span>
              <strong>{previousFeature.title}</strong>
            </a>
            <a
              className="feature-page__pager-link"
              href={`#/features/${nextFeature.slug}`}
            >
              <span>Next feature</span>
              <strong>{nextFeature.title}</strong>
            </a>
          </div>
          <div className="button-row">
            <a className="button button--primary" href="#/register">
              Register
            </a>
            <a className="button button--secondary" href="#/">
              Back to home
            </a>
          </div>
        </article>
      </section>
    </section>
  )
}
