import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { AuthPage } from './components/AuthPage'
import { CartPage } from './components/CartPage'
import { DiseaseDetailPage } from './components/DiseaseDetailPage'
import { DiseasesDirectoryPage } from './components/DiseasesDirectoryPage'
import { HomePage } from './components/HomePage'
import { MedicineDetailPage } from './components/MedicineDetailPage'
import { MedicinesPage } from './components/MedicinesPage'
import { SiteHeader } from './components/SiteHeader'
import { diseaseDirectory } from './data/diseaseDirectory.mock'
import { medicineCatalog } from './data/medicineCatalog.mock'

type AppRoute =
  | { page: 'home' }
  | { page: 'medicines' }
  | { page: 'medicine'; slug: string }
  | { page: 'cart' }
  | { page: 'diseases' }
  | { page: 'disease'; slug: string }
  | { page: 'login' }
  | { page: 'register' }

type CartItem = {
  medicineId: number
  quantity: number
}

function getCurrentRoute(): AppRoute {
  const rawHash = window.location.hash.replace(/^#/, '') || '/'
  const normalizedHash = rawHash.startsWith('/') ? rawHash : `/${rawHash}`

  if (normalizedHash === '/' || normalizedHash === '') {
    return { page: 'home' }
  }

  if (normalizedHash === '/login') {
    return { page: 'login' }
  }

  if (normalizedHash === '/medicines') {
    return { page: 'medicines' }
  }

  if (normalizedHash.startsWith('/medicines/')) {
    return {
      page: 'medicine',
      slug: normalizedHash.replace('/medicines/', ''),
    }
  }

  if (normalizedHash === '/cart') {
    return { page: 'cart' }
  }

  if (normalizedHash === '/diseases') {
    return { page: 'diseases' }
  }

  if (normalizedHash.startsWith('/diseases/')) {
    return {
      page: 'disease',
      slug: normalizedHash.replace('/diseases/', ''),
    }
  }

  if (normalizedHash === '/register') {
    return { page: 'register' }
  }

  return { page: 'home' }
}

function App() {
  const [route, setRoute] = useState<AppRoute>(() => getCurrentRoute())
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const currentHashPath = window.location.hash.replace(/^#/, '') || '/'

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/'
    }

    const handleHashChange = () => setRoute(getCurrentRoute())
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [route])

  const activeDisease = useMemo(() => {
    if (route.page !== 'disease') {
      return null
    }

    return diseaseDirectory.find((disease) => disease.slug === route.slug) ?? null
  }, [route])

  const activeMedicine = useMemo(() => {
    if (route.page !== 'medicine') {
      return null
    }

    return medicineCatalog.find((medicine) => medicine.slug === route.slug) ?? null
  }, [route])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  )

  const handleAddToCart = (medicineId: number, quantity: number) => {
    setCartItems((current) => {
      const existingItem = current.find((item) => item.medicineId === medicineId)

      if (!existingItem) {
        return [...current, { medicineId, quantity }]
      }

      return current.map((item) =>
        item.medicineId === medicineId
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      )
    })
  }

  const handleUpdateCartQuantity = (medicineId: number, quantity: number) => {
    setCartItems((current) =>
      current.map((item) =>
        item.medicineId === medicineId ? { ...item, quantity } : item,
      ),
    )
  }

  const handleRemoveCartItem = (medicineId: number) => {
    setCartItems((current) =>
      current.filter((item) => item.medicineId !== medicineId),
    )
  }

  const handleSendOrder = () => {
    setCartItems([])
  }

  let content = <HomePage diseases={diseaseDirectory} medicines={medicineCatalog} />

  if (route.page === 'login') {
    content = <AuthPage mode="login" />
  } else if (route.page === 'medicines') {
    content = <MedicinesPage medicines={medicineCatalog} />
  } else if (route.page === 'medicine' && activeMedicine) {
    content = (
      <MedicineDetailPage
        medicine={activeMedicine}
        medicines={medicineCatalog}
        onAddToCart={handleAddToCart}
      />
    )
  } else if (route.page === 'cart') {
    content = (
      <CartPage
        cartItems={cartItems}
        medicines={medicineCatalog}
        onRemoveItem={handleRemoveCartItem}
        onSendOrder={handleSendOrder}
        onUpdateQuantity={handleUpdateCartQuantity}
      />
    )
  } else if (route.page === 'diseases') {
    content = <DiseasesDirectoryPage diseases={diseaseDirectory} />
  } else if (route.page === 'disease' && activeDisease) {
    content = (
      <DiseaseDetailPage disease={activeDisease} diseases={diseaseDirectory} />
    )
  } else if (route.page === 'register') {
    content = <AuthPage mode="register" />
  }

  return (
    <div className="site-shell">
      <SiteHeader
        activePath={currentHashPath}
        cartCount={cartCount}
      />
      <main className="site-main">{content}</main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <div>
            <h2 className="site-footer__brand">BIS Hospitals</h2>
            <p className="site-footer__text">
              Frontend-only healthcare website demo focused on disease guidance,
              pharmacy products, medicine details, and the cart flow.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="site-footer__links">
              <li>
                <a href="#/">Home</a>
              </li>
              <li>
                <a href="#/login">Login</a>
              </li>
              <li>
                <a href="#/medicines">Medicines</a>
              </li>
              <li>
                <a href="#/cart">Cart</a>
              </li>
              <li>
                <a href="#/diseases">Diseases</a>
              </li>
              <li>
                <a href="#/register">Register</a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default App
