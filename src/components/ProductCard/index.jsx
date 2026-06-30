import './index.css'

const ProductCard = ({ product, addToCart }) => {
  const { image, title, price, category } = product

  return (
    <div className="product-card">
      <img
        src={image}
        alt={title}
        className="product-image"
      />

      <p className="product-category">
        {category}
      </p>

      <h3 className="product-title">
        {title}
      </h3>

      <h2 className="product-price">
        ${price}
      </h2>

      <button
        className="add-cart-btn"
        onClick={() => addToCart(product)}
      >
        Add to cart
      </button>
    </div>
  )
}

export default ProductCard