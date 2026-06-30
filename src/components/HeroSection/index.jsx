import { Link } from 'react-router-dom'
import './index.css'

const HeroSection = () => {
  return (
    <section className="hero">
      <p className="hero-subtitle">
        CURATED ESSENTIALS
      </p>

      <h1>
        Design-forward goods for
        <br />
        everyday life.
      </h1>

      <p className="hero-text">
        Browse categories, filter in real time,
        and build your cart.
      </p>

      <Link to="/shop">
        <button className="hero-btn">
          Shop collection
        </button>
      </Link>
    </section>
  )
}

export default HeroSection