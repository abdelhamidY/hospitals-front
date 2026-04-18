import { useMemo, useState } from 'react'
import type { MedicineEntry } from '../data/medicineCatalog.mock'

type MedicinesPageProps = {
  medicines: MedicineEntry[]
}

export function MedicinesPage({ medicines }: MedicinesPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set(medicines.map((medicine) => medicine.category))],
    [medicines],
  )

  const filteredMedicines = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return medicines.filter((medicine) => {
      const matchesCategory =
        selectedCategory === 'All' || medicine.category === selectedCategory

      const matchesSearch =
        query.length === 0 ||
        [
          medicine.name,
          medicine.category,
          medicine.shortDescription,
          medicine.pharmacyName,
          medicine.usage,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query)

      return matchesCategory && matchesSearch
    })
  }, [medicines, searchTerm, selectedCategory])

  return (
    <section className="medicines-page">
      <div className="medicines-page__hero">
        <p className="section-kicker">Pharmacy Store</p>
        <h1>Select a product from the pharmacy and continue to the order flow.</h1>
        <p className="medicines-page__lead">
          Browse the medicine list, open any product card to review the full
          details, add the item to cart, and send the order from checkout.
        </p>

        <div className="medicines-page__toolbar">
          <label className="form-field">
            <span>Search medicines</span>
            <input
              name="medicineSearch"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by medicine, pharmacy, category, or usage"
              type="search"
              value={searchTerm}
            />
          </label>

          <label className="form-field">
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

      <section className="medicines-grid" aria-label="Medicines list">
        {filteredMedicines.map((medicine) => (
          <a
            className="medicine-card"
            href={`#/medicines/${medicine.slug}`}
            key={medicine.id}
          >
            <div className="medicine-card__image-wrap">
              <img alt={medicine.name} className="medicine-card__image" src={medicine.image} />
            </div>
            <div className="medicine-card__content">
              <div className="medicine-card__topline">
                <span className="medicine-card__category">{medicine.category}</span>
                <span className="medicine-card__pharmacy">{medicine.pharmacyName}</span>
              </div>
              <h2>{medicine.name}</h2>
              <p className="medicine-card__description">{medicine.shortDescription}</p>
              <div className="medicine-card__footer">
                <div className="medicine-card__price-group">
                  <span className="medicine-card__price-label">Price</span>
                  <strong>{medicine.price} EGP</strong>
                </div>
                <span className="medicine-card__cta">View details</span>
              </div>
            </div>
          </a>
        ))}
      </section>

      {filteredMedicines.length === 0 && (
        <section className="content-panel">
          <h2>No medicines found</h2>
          <p>Try another search term or switch the category filter to All.</p>
        </section>
      )}
    </section>
  )
}
