import ProductCard from '../ProductCard'
import './index.css'

const ProductGrid = ({
  products,
  addToCart,
}) => {
  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  )
}

export default ProductGrid