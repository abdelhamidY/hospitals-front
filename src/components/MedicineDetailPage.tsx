import { useState } from 'react'
import type { MedicineEntry } from '../data/medicineCatalog.mock'

type MedicineDetailPageProps = {
  medicine: MedicineEntry
  medicines: MedicineEntry[]
  onAddToCart: (medicineId: number, quantity: number) => void
}

export function MedicineDetailPage({
  medicine,
  medicines,
  onAddToCart,
}: MedicineDetailPageProps) {
  const [quantity, setQuantity] = useState(1)
  const [statusMessage, setStatusMessage] = useState('')

  const currentIndex = medicines.findIndex((entry) => entry.slug === medicine.slug)
  const previousMedicine =
    currentIndex > 0 ? medicines[currentIndex - 1] : medicines[medicines.length - 1]
  const nextMedicine =
    currentIndex < medicines.length - 1 ? medicines[currentIndex + 1] : medicines[0]

  const handleAddToCart = () => {
    onAddToCart(medicine.id, quantity)
    setStatusMessage(`${quantity} item(s) added to cart.`)
  }

  return (
    <section className="medicine-detail-page">
      <div className="medicine-detail-page__hero">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <a href="#/">Home</a>
          <span>/</span>
          <a href="#/medicines">Medicines</a>
          <span>/</span>
          <span>{medicine.name}</span>
        </nav>

        <div className="medicine-detail-page__hero-layout">
          <div className="medicine-detail-page__image-panel">
            <img alt={medicine.name} className="medicine-detail-page__image" src={medicine.image} />
          </div>

          <div className="medicine-card__content">
            <p className="section-kicker">{medicine.category}</p>
            <h1>{medicine.name}</h1>
            <p className="medicine-detail-page__lead">{medicine.description}</p>

            <div className="medicine-detail-page__facts">
              <div className="summary-card">
                <strong>{medicine.price} EGP</strong>
                <span>Price</span>
              </div>
              <div className="summary-card">
                <strong>{medicine.pharmacyName}</strong>
                <span>Pharmacy</span>
              </div>
              <div className="summary-card">
                <strong>{medicine.stockStatus}</strong>
                <span>Status</span>
              </div>
            </div>

            <div className="medicine-detail-page__purchase">
              <label className="form-field medicine-detail-page__quantity">
                <span>Quantity</span>
                <input
                  min={1}
                  onChange={(event) =>
                    setQuantity(Math.max(1, Number(event.target.value) || 1))
                  }
                  type="number"
                  value={quantity}
                />
              </label>
              <button className="button button--primary" onClick={handleAddToCart} type="button">
                Add to Cart
              </button>
              <a className="button button--secondary" href="#/cart">
                Go to Cart
              </a>
            </div>

            <p aria-live="polite" className="form-status">
              {statusMessage ||
                'Add this product to cart, then open the cart page to send the order.'}
            </p>
          </div>
        </div>
      </div>

      <div className="medicine-detail-page__grid">
        <article className="content-panel">
          <h2>Product details</h2>
          <ul className="content-list">
            <li>Dosage: {medicine.dosage}</li>
            <li>Use case: {medicine.usage}</li>
            <li>Pharmacy: {medicine.pharmacyName}</li>
            <li>Availability: {medicine.stockStatus}</li>
          </ul>
        </article>

        <article className="content-panel">
          <h2>Benefits</h2>
          <ul className="content-list">
            {medicine.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="medicine-detail-page__grid">
        <article className="content-panel">
          <h2>Directions</h2>
          <ul className="content-list">
            {medicine.directions.map((direction) => (
              <li key={direction}>{direction}</li>
            ))}
          </ul>
        </article>

        <article className="content-panel">
          <h2>Warnings</h2>
          <ul className="content-list">
            {medicine.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </article>
      </div>

      <section className="content-panel">
        <h2>Browse other medicines</h2>
        <div className="feature-page__pager">
          <a
            className="feature-page__pager-link"
            href={`#/medicines/${previousMedicine.slug}`}
          >
            <span>Previous medicine</span>
            <strong>{previousMedicine.name}</strong>
          </a>
          <a
            className="feature-page__pager-link"
            href={`#/medicines/${nextMedicine.slug}`}
          >
            <span>Next medicine</span>
            <strong>{nextMedicine.name}</strong>
          </a>
        </div>
      </section>
    </section>
  )
}
