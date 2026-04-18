import { useMemo, useState } from 'react'
import type { DiseaseEntry } from '../data/diseaseDirectory.mock'

type DiseasesDirectoryPageProps = {
  diseases: DiseaseEntry[]
}

export function DiseasesDirectoryPage({
  diseases,
}: DiseasesDirectoryPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set(diseases.map((disease) => disease.category))],
    [diseases],
  )

  const filteredDiseases = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase()

    return diseases.filter((disease) => {
      const matchesCategory =
        selectedCategory === 'All' || disease.category === selectedCategory

      const haystack = [
        disease.name,
        disease.category,
        disease.summary,
        ...disease.doctors,
        ...disease.risks,
      ]
        .join(' ')
        .toLowerCase()

      const matchesSearch =
        normalizedQuery.length === 0 || haystack.includes(normalizedQuery)

      return matchesCategory && matchesSearch
    })
  }, [diseases, searchTerm, selectedCategory])

  return (
    <section className="diseases-page">
      <div className="diseases-page__hero">
        <p className="section-kicker">Disease Directory</p>
        <h1>Search diseases, review risks, and know which doctors to visit.</h1>
        <p className="diseases-page__lead">
          This page is for general educational use only. It helps users browse
          common diseases, understand major risks and complications, and see the
          kinds of doctors who commonly manage each condition.
        </p>
        <div className="diseases-page__toolbar">
          <label className="form-field diseases-page__search">
            <span>Search diseases or doctors</span>
            <input
              name="diseaseSearch"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by disease, risk, or doctor specialty"
              type="search"
              value={searchTerm}
            />
          </label>

          <label className="form-field diseases-page__filter">
            <span>Filter by category</span>
            <select
              onChange={(event) => setSelectedCategory(event.target.value)}
              value={selectedCategory}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <section className="content-panel diseases-page__info">
        <h2>How to use this page</h2>
        <ul className="content-list">
          <li>Use the search box to find a disease, risk, or doctor specialty.</li>
          <li>Use the category filter to narrow the results by body system.</li>
          <li>Check Risks (الأخطار) to understand why follow-up matters.</li>
          <li>
            Review Doctors to visit to see the most common clinical
            specialties involved.
          </li>
        </ul>
      </section>

      <section className="diseases-grid" aria-label="Disease results">
        {filteredDiseases.map((disease) => (
          <a
            className="disease-card disease-card--link"
            href={`#/diseases/${disease.slug}`}
            key={disease.id}
          >
            <h2>{disease.name}</h2>
            <p>{disease.summary}</p>
          </a>
        ))}
      </section>

      {filteredDiseases.length === 0 && (
        <section className="content-panel diseases-page__empty">
          <h2>No diseases found</h2>
          <p>
            Try another search term or switch the category filter back to All.
          </p>
        </section>
      )}

      <section className="content-panel diseases-page__disclaimer">
        <h2>Medical note</h2>
        <p>
          This directory is informational and does not replace medical advice,
          diagnosis, or emergency care. If symptoms are severe, sudden, or
          worsening, seek urgent medical help.
        </p>
      </section>
    </section>
  )
}
