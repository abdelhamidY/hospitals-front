import type { DiseaseEntry } from '../data/diseaseDirectory.mock'

type DiseaseDetailPageProps = {
  disease: DiseaseEntry
  diseases: DiseaseEntry[]
}

export function DiseaseDetailPage({
  disease,
  diseases,
}: DiseaseDetailPageProps) {
  const currentIndex = diseases.findIndex((entry) => entry.slug === disease.slug)
  const previousDisease =
    currentIndex > 0 ? diseases[currentIndex - 1] : diseases[diseases.length - 1]
  const nextDisease =
    currentIndex < diseases.length - 1 ? diseases[currentIndex + 1] : diseases[0]

  return (
    <section className="disease-detail-page">
      <div className="disease-detail-page__hero">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <a href="#/">Home</a>
          <span>/</span>
          <a href="#/diseases">Diseases</a>
          <span>/</span>
          <span>{disease.name}</span>
        </nav>

        <p className="section-kicker">Disease Details</p>
        <h1>{disease.name}</h1>
        <p className="disease-detail-page__lead">{disease.summary}</p>
      </div>

      <div className="disease-detail-page__grid">
        <article className="content-panel">
          <h2>Overview</h2>
          <p>{disease.description}</p>
        </article>

        <article className="content-panel">
          <h2>Risks (الأخطار)</h2>
          <ul className="content-list">
            {disease.risks.map((risk) => (
              <li key={risk}>{risk}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="disease-detail-page__grid">
        <article className="content-panel">
          <h2>Doctors to visit</h2>
          <div className="doctor-tags" aria-label={`Doctors for ${disease.name}`}>
            {disease.doctors.map((doctor) => (
              <span className="doctor-tag" key={doctor}>
                {doctor}
              </span>
            ))}
          </div>
        </article>

        <article className="content-panel">
          <h2>When not to wait</h2>
          <p>{disease.urgentNote}</p>
        </article>
      </div>

      <section className="content-panel">
        <h2>More details</h2>
        <div className="disease-detail-page__sections">
          {disease.details.map((detail) => (
            <article className="disease-detail-page__section" key={detail.heading}>
              <h3>{detail.heading}</h3>
              <p>{detail.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-panel">
        <h2>Source</h2>
        <p>
          This page is based on public medical information from{' '}
          <a href={disease.sourceUrl} rel="noreferrer" target="_blank">
            {disease.sourceName}
          </a>
          .
        </p>
      </section>

      <section className="content-panel">
        <h2>Browse other diseases</h2>
        <div className="feature-page__pager">
          <a
            className="feature-page__pager-link"
            href={`#/diseases/${previousDisease.slug}`}
          >
            <span>Previous disease</span>
            <strong>{previousDisease.name}</strong>
          </a>
          <a
            className="feature-page__pager-link"
            href={`#/diseases/${nextDisease.slug}`}
          >
            <span>Next disease</span>
            <strong>{nextDisease.name}</strong>
          </a>
        </div>
        <div className="button-row">
          <a className="button button--secondary" href="#/diseases">
            Back to disease list
          </a>
        </div>
      </section>
    </section>
  )
}
