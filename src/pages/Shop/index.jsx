import { useContext, useMemo, useState } from 'react'
import { CartContext } from '../../context/CartContext'

import ProductFilters from '../../components/ProductFilters'
import ProductGrid from '../../components/ProductGrid'

import './index.css'

const Shop = ({ products }) => {
  const { addToCart } =
    useContext(CartContext)

  const [searchTerm, setSearchTerm] =
    useState('')

  const [
    selectedCategories,
    setSelectedCategories,
  ] = useState([])

  const [sortOption, setSortOption] =
    useState('LOW')

  const categories = [
    ...new Set(products.map(p => p.category)),
  ]

  const filteredProducts = useMemo(() => {
    let updated = [...products]

    if (searchTerm) {
      updated = updated.filter(product =>
        product.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategories.length > 0) {
      updated = updated.filter(product =>
        selectedCategories.includes(
          product.category
        )
      )
    }

    switch (sortOption) {
      case 'LOW':
        updated.sort(
          (a, b) => a.price - b.price
        )
        break

      case 'HIGH':
        updated.sort(
          (a, b) => b.price - a.price
        )
        break

      case 'AZ':
        updated.sort((a, b) =>
          a.title.localeCompare(b.title)
        )
        break

      case 'ZA':
        updated.sort((a, b) =>
          b.title.localeCompare(a.title)
        )
        break

      default:
        break
    }

    return updated
  }, [
    products,
    searchTerm,
    selectedCategories,
    sortOption,
  ])

  return (
    <div className="shop-container">
      <ProductFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategories={
          selectedCategories
        }
        setSelectedCategories={
          setSelectedCategories
        }
        sortOption={sortOption}
        setSortOption={setSortOption}
        categories={categories}
      />

      <div className="products-section">
        <p>
          Showing {filteredProducts.length}{' '}
          products
        </p>

        <ProductGrid
          products={filteredProducts}
          addToCart={addToCart}
        />
      </div>
    </div>
  )
}

export default Shop