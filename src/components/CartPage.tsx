import { useMemo, useState } from 'react'
import type { MedicineEntry } from '../data/medicineCatalog.mock'

type CartItem = {
  medicineId: number
  quantity: number
}

type CartPageProps = {
  cartItems: CartItem[]
  medicines: MedicineEntry[]
  onUpdateQuantity: (medicineId: number, quantity: number) => void
  onRemoveItem: (medicineId: number) => void
  onSendOrder: () => void
}

export function CartPage({
  cartItems,
  medicines,
  onUpdateQuantity,
  onRemoveItem,
  onSendOrder,
}: CartPageProps) {
  const [statusMessage, setStatusMessage] = useState('')

  const lineItems = useMemo(
    () =>
      cartItems
        .map((item) => {
          const medicine = medicines.find((entry) => entry.id === item.medicineId)

          if (!medicine) {
            return null
          }

          return {
            ...item,
            medicine,
            lineTotal: medicine.price * item.quantity,
          }
        })
        .filter(Boolean) as Array<{
        medicineId: number
        quantity: number
        medicine: MedicineEntry
        lineTotal: number
      }>,
    [cartItems, medicines],
  )

  const total = lineItems.reduce((sum, item) => sum + item.lineTotal, 0)

  const handleSubmitOrder = () => {
    if (lineItems.length === 0) {
      setStatusMessage('Your cart is empty.')
      return
    }

    onSendOrder()
    setStatusMessage('Order sent successfully. This is a frontend-only demo checkout.')
  }

  return (
    <section className="cart-page">
      <div className="cart-page__hero">
        <p className="section-kicker">Cart</p>
        <h1>Review your selected pharmacy products and send the order.</h1>
        <p className="cart-page__lead">
          This page completes the mock pharmacy flow by letting users update
          quantities and send the order request locally.
        </p>
      </div>

      {lineItems.length === 0 ? (
        <section className="content-panel">
          <h2>Your cart is empty</h2>
          <p>Browse the medicines page and add products to start an order.</p>
          <div className="button-row">
            <a className="button button--primary" href="#/medicines">
              Browse Medicines
            </a>
          </div>
        </section>
      ) : (
        <>
          <section className="cart-list">
            {lineItems.map((item) => (
              <article className="cart-item" key={item.medicineId}>
                <img alt={item.medicine.name} className="cart-item__image" src={item.medicine.image} />
                <div className="medicine-card__content">
                  <div>
                    <h2>{item.medicine.name}</h2>
                    <p>{item.medicine.pharmacyName}</p>
                  </div>
                  <div className="cart-item__controls">
                    <label className="form-field medicine-detail-page__quantity">
                      <span>Quantity</span>
                      <input
                        min={1}
                        onChange={(event) =>
                          onUpdateQuantity(
                            item.medicineId,
                            Math.max(1, Number(event.target.value) || 1),
                          )
                        }
                        type="number"
                        value={item.quantity}
                      />
                    </label>
                    <strong>{item.lineTotal} EGP</strong>
                    <button
                      className="button button--secondary"
                      onClick={() => onRemoveItem(item.medicineId)}
                      type="button"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="cart-page__summary-grid">
            <article className="content-panel">
              <h2>Order summary</h2>
              <ul className="content-list">
                <li>Total items: {lineItems.reduce((sum, item) => sum + item.quantity, 0)}</li>
                <li>Total amount: {total} EGP</li>
                <li>Checkout type: Frontend-only order request</li>
              </ul>
            </article>

            <article className="content-panel">
              <h2>Send order</h2>
              <p>
                Submit the pharmacy order request using the current cart
                contents. No backend or payment system is connected.
              </p>
              <div className="button-row">
                <button className="button button--primary" onClick={handleSubmitOrder} type="button">
                  Send Order
                </button>
                <a className="button button--secondary" href="#/medicines">
                  Continue Shopping
                </a>
              </div>
              <p aria-live="polite" className="form-status">
                {statusMessage || 'Orders are submitted locally for demo purposes.'}
              </p>
            </article>
          </section>
        </>
      )}
    </section>
  )
}
