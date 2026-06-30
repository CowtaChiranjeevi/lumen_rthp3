import './index.css'

const OrderSummary = ({ cartItems }) => {
  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  )

  const shipping =
    cartItems.length === 0 ? 0 : 5.99

  const total = subtotal + shipping

  return (
    <div className="summary-card">
      <h2>Order summary</h2>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="summary-row total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button className="checkout-main-btn">
        Proceed to checkout
      </button>
    </div>
  )
}

export default OrderSummary