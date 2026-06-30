import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

import HeroSection from '../../components/HeroSection'
import FeaturedProducts from '../../components/FeaturedProducts'

const Home = ({ products }) => {
  const { addToCart } =
    useContext(CartContext)

  return (
    <>
      <HeroSection />

      <FeaturedProducts
        products={products}
        addToCart={addToCart}
      />
    </>
  )
}

export default Home