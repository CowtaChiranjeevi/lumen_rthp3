import ProductCard from '../ProductCard'
import './index.css'

const FeaturedProducts = ({
  products,
  addToCart,
}) => {
  return (
    <section className="featured-section">
      <div className="featured-top">
        <div>
          <h2>Featured picks</h2>
          <p>Highlight reel from the catalog</p>
        </div>

        <p>View all →</p>
      </div>

      <div className="featured-grid">
        {products.slice(0, 4).map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default FeaturedProducts