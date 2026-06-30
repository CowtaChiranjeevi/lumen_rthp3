import { useContext, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import MiniCart from './components/MiniCart'

import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'

import CartProvider, {
  CartContext,
} from './context/CartContext'

import './App.css'

const AppContent = () => {
  const { cartItems } =
    useContext(CartContext)

  const [products, setProducts] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  const [showMiniCart, setShowMiniCart] =
    useState(false)

  const [darkMode, setDarkMode] =
    useState(false)

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch(
          'https://fakestoreapi.com/products'
        )

        const data = await response.json()

        setProducts(data)
      } catch (err) {
        setError(
          'Failed to fetch products'
        )
      } finally {
        setLoading(false)
      }
    }

    getProducts()
  }, [])

  const cartCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  )

  if (loading) return <h2>Loading...</h2>

  if (error) return <h2>{error}</h2>

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Header
        cartCount={cartCount}
        toggleMiniCart={() =>
          setShowMiniCart(!showMiniCart)
        }
        darkMode={darkMode}
        toggleDarkMode={() =>
          setDarkMode(!darkMode)
        }
      />

      {showMiniCart && (
        <MiniCart
          cartItems={cartItems}
          closeCart={() =>
            setShowMiniCart(false)
          }
        />
      )}

      <main className="app-container">
        <Routes>
          <Route
            path="/"
            element={
              <Home products={products} />
            }
          />

          <Route
            path="/shop"
            element={
              <Shop products={products} />
            }
          />

          <Route
            path="/cart"
            element={<Cart />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

const App = () => (
  <BrowserRouter>
    <CartProvider>
      <AppContent />
    </CartProvider>
  </BrowserRouter>
)

export default App