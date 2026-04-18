import { useEffect, useState } from 'react'

type SiteHeaderProps = {
  activePath: string
  cartCount: number
}

export function SiteHeader({
  activePath,
  cartCount,
}: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleHashChange = () => setIsMenuOpen(false)
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-brand" href="#/">
          <span className="site-brand__mark">B</span>
          <span className="site-brand__text">
            <strong>BIS Hospitals</strong>
            <small>Healthcare Platform</small>
          </span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          className="site-header__menu-button"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          Menu
        </button>

        <nav
          aria-label="Primary"
          className={`site-nav ${isMenuOpen ? 'is-open' : ''}`}
          id="primary-navigation"
        >
          <a
            aria-current={
              activePath === '/medicines' || activePath.startsWith('/medicines/')
                ? 'page'
                : undefined
            }
            className={
              activePath === '/medicines' || activePath.startsWith('/medicines/')
                ? 'is-active'
                : undefined
            }
            href="#/medicines"
            title="Medicines"
          >
            Store
          </a>
          <a
            aria-current={activePath === '/login' ? 'page' : undefined}
            className={activePath === '/login' ? 'is-active' : undefined}
            href="#/login"
            title="Login"
          >
            Sign In
          </a>
          <a
            aria-current={
              activePath === '/diseases' || activePath.startsWith('/diseases/')
                ? 'page'
                : undefined
            }
            className={
              activePath === '/diseases' || activePath.startsWith('/diseases/')
                ? 'is-active'
                : undefined
            }
            href="#/diseases"
            title="Diseases"
          >
            Directory
          </a>
          <a
            aria-current={activePath === '/cart' ? 'page' : undefined}
            className={activePath === '/cart' ? 'is-active' : undefined}
            href="#/cart"
            title="Cart"
          >
            {cartCount > 0 ? `Cart ${cartCount}` : 'Cart'}
          </a>
          <a
            aria-current={activePath === '/register' ? 'page' : undefined}
            className={`site-nav__register-link ${
              activePath === '/register' ? 'is-active' : ''
            }`.trim()}
            href="#/register"
            title="Register"
          >
            Join
          </a>
        </nav>
      </div>
    </header>
  )
}
