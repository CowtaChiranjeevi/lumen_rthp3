import './index.css'

const CartItem = ({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) => {
  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.title}
      />

      <div className="cart-item-details">
        <h3>{item.title}</h3>

        <p>${item.price} each</p>

        <div className="quantity-box">
          <button
            onClick={() =>
              decreaseQuantity(item.id)
            }
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() =>
              increaseQuantity(item.id)
            }
          >
            +
          </button>

          <button
            className="remove-btn"
            onClick={() =>
              removeItem(item.id)
            }
          >
            Remove
          </button>
        </div>
      </div>

      <h3>
        $
        {(item.price * item.quantity).toFixed(
          2
        )}
      </h3>
    </div>
  )
}

export default CartItem