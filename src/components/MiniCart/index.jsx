import { Link } from 'react-router-dom'
import './index.css'

const MiniCart = ({ cartItems, closeCart }) => {
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  return (
    <div className="mini-cart">
      <h4>Mini cart</h4>

      {cartItems.length === 0 ? (
        <p className="empty-text">
          Your cart is empty
        </p>
      ) : (
        <>
          <div className="mini-cart-items">
            {cartItems.map(item => (
              <div
                key={item.id}
                className="mini-cart-item"
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="mini-cart-info">
                  <p>{item.title}</p>

                  <span>
                    ${item.price} × {item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mini-cart-footer">
            <p>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </p>

            <div className="mini-cart-actions">
              <Link
                to="/cart"
                onClick={closeCart}
              >
                <button className="view-btn">
                  View cart
                </button>
              </Link>

              <button className="checkout-btn">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default MiniCart