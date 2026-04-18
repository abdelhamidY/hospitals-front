import { useEffect, useState } from 'react'
import type { DiseaseEntry } from '../data/diseaseDirectory.mock'
import type { MedicineEntry } from '../data/medicineCatalog.mock'

type HomePageProps = {
  diseases: DiseaseEntry[]
  medicines: MedicineEntry[]
}

const heroSlides = [
  {
    eyebrow: 'Disease Guidance',
    title: 'Browse diseases, understand risks, and know which doctors to visit.',
    description:
      'Use the disease directory to open detailed pages with risks, follow-up notes, and the most relevant doctor specialties for each condition.',
    primaryLabel: 'Explore Diseases',
    primaryHref: '#/diseases',
    secondaryLabel: 'Open Store',
    secondaryHref: '#/medicines',
    stats: [
      { value: '6', label: 'Disease cards' },
      { value: '6', label: 'Medicine products' },
      { value: '1', label: 'Cart flow' },
    ],
  },
  {
    eyebrow: 'Pharmacy Store',
    title: 'Select medicines from the store and continue to a simple order flow.',
    description:
      'The store section shows medicine cards with images, details, pricing, and a product page where users can add items directly to cart.',
    primaryLabel: 'Open Store',
    primaryHref: '#/medicines',
    secondaryLabel: 'Open Cart',
    secondaryHref: '#/cart',
    stats: [
      { value: '4', label: 'Home medicine cards' },
      { value: '1', label: 'Store page' },
      { value: '1', label: 'Cart page' },
    ],
  },
  {
    eyebrow: 'Product Details',
    title: 'Open detail pages for both diseases and medicines from one clean website.',
    description:
      'The website is now focused only on the disease directory, medicine store, their detail pages, and the cart experience.',
    primaryLabel: 'View Diseases',
    primaryHref: '#/diseases',
    secondaryLabel: 'View Medicines',
    secondaryHref: '#/medicines',
    stats: [
      { value: '2', label: 'Main content areas' },
      { value: '2', label: 'Detail page types' },
      { value: '1', label: 'Simple checkout' },
    ],
  },
]

export function HomePage({ diseases, medicines }: HomePageProps) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  const currentSlide = heroSlides[activeSlide]

  return (
    <section className="home-page">
      <div className="hero-banner hero-slider">
        <div className="hero-banner__content">
          <p className="section-kicker">{currentSlide.eyebrow}</p>
          <h1>{currentSlide.title}</h1>
          <p className="hero-banner__text">
            {currentSlide.description}
          </p>
          <div className="button-row">
            <a className="button button--primary" href={currentSlide.primaryHref}>
              {currentSlide.primaryLabel}
            </a>
            <a className="button button--secondary" href={currentSlide.secondaryHref}>
              {currentSlide.secondaryLabel}
            </a>
          </div>
          <div className="hero-slider__controls" aria-label="Home slider controls">
            {heroSlides.map((slide, index) => (
              <button
                aria-label={`Show slide ${index + 1}`}
                className={`hero-slider__dot ${index === activeSlide ? 'is-active' : ''}`}
                key={slide.title}
                onClick={() => setActiveSlide(index)}
                type="button"
              />
            ))}
          </div>
        </div>

        <div className="hero-banner__summary">
          {currentSlide.stats.map((stat) => (
            <div className="summary-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="standard-section">
        <div className="section-heading section-heading--with-action">
          <div>
            <p className="section-kicker">Medicines</p>
            <h2>Choose pharmacy products and open full medicine details</h2>
            <p>
              Click on any medicine card to view the details, then add the
              product to cart and continue to the order page.
            </p>
          </div>
          <a className="button button--secondary" href="#/medicines">
            Watch All
          </a>
        </div>

        <div className="medicines-grid">
          {medicines.slice(0, 4).map((medicine) => (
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
        </div>
      </section>

      <section className="standard-section">
        <div className="section-heading section-heading--with-action">
          <div>
            <p className="section-kicker">Diseases</p>
            <h2>Browse common diseases and open full details</h2>
            <p>
              Start with simple cards, then open the disease detail page to see
              risks, doctors to visit, and important follow-up guidance.
            </p>
          </div>
          <a className="button button--secondary" href="#/diseases">
            View All Diseases
          </a>
        </div>

        <div className="diseases-grid">
          {diseases.slice(0, 6).map((disease) => (
            <a
              className="disease-card disease-card--link"
              href={`#/diseases/${disease.slug}`}
              key={disease.id}
            >
              <h2>{disease.name}</h2>
              <p>{disease.summary}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="standard-section standard-section--split">
        <article className="content-panel">
          <h2>Website sections included</h2>
          <ul className="content-list">
            <li>Home page with quick access to diseases and medicines</li>
            <li>Diseases list page and disease detail pages</li>
            <li>Medicines store page and medicine detail pages</li>
            <li>Cart page for sending the pharmacy order request</li>
          </ul>
        </article>

        <article className="content-panel">
          <h2>Implementation notes</h2>
          <ul className="content-list">
            <li>Mock content only with no API calls</li>
            <li>Frontend hash navigation to simulate multiple pages</li>
            <li>Focused only on diseases, medicine products, and cart flow</li>
            <li>Responsive layout for mobile, tablet, and desktop</li>
            <li>Reusable cards and detail-page components</li>
          </ul>
        </article>
      </section>
    </section>
  )
}
