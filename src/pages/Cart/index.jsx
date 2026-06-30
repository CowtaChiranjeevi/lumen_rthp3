import { useContext } from 'react'
import { Link } from 'react-router-dom'

import { CartContext } from '../../context/CartContext'

import CartItem from '../../components/CartItem'
import OrderSummary from '../../components/OrderSummary'

import './index.css'

const Cart = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useContext(CartContext)

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>

        <Link to="/shop">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-items">
        {cartItems.map(item => (
          <CartItem
            key={item.id}
            item={item}
            increaseQuantity={
              increaseQuantity
            }
            decreaseQuantity={
              decreaseQuantity
            }
            removeItem={removeItem}
          />
        ))}
      </div>

      <OrderSummary
        cartItems={cartItems}
      />
    </div>
  )
}

export default Cart