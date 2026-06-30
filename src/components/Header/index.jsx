import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import './index.css'

const Header = ({
  cartCount,
  toggleMiniCart,
  darkMode,
  toggleDarkMode,
}) => {
  return (
    <header className="header">
      <div className="logo">
        Lumen<span>.</span>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
      </nav>

      <div className="header-actions">
        <button
          className="theme-btn"
          onClick={toggleDarkMode}
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>

        <button
          className="cart-btn"
          onClick={toggleMiniCart}
        >
          <ShoppingBag size={18} />

          {cartCount > 0 && (
            <span className="cart-count">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header