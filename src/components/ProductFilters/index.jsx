import './index.css'

const ProductFilters = ({
  searchTerm,
  setSearchTerm,
  selectedCategories,
  setSelectedCategories,
  sortOption,
  setSortOption,
  categories,
}) => {
  const onCategoryChange = category => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter(
          each => each !== category
        )
      )
    } else {
      setSelectedCategories([
        ...selectedCategories,
        category,
      ])
    }
  }

  return (
    <aside className="filters-container">
      <div className="filter-group">
        <h4>SEARCH</h4>

        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={e =>
            setSearchTerm(e.target.value)
          }
        />
      </div>

      <div className="filter-group">
        <h4>CATEGORY</h4>

        {categories.map(category => (
          <label key={category}>
            <input
              type="checkbox"
              checked={selectedCategories.includes(
                category
              )}
              onChange={() =>
                onCategoryChange(category)
              }
            />

            {category}
          </label>
        ))}

        {selectedCategories.length > 0 && (
          <button
            className="clear-btn"
            onClick={() =>
              setSelectedCategories([])
            }
          >
            Clear categories
          </button>
        )}
      </div>

      <div className="filter-group">
        <h4>SORT</h4>

        <select
          value={sortOption}
          onChange={e =>
            setSortOption(e.target.value)
          }
        >
          <option value="LOW">
            Price: Low to High
          </option>

          <option value="HIGH">
            Price: High to Low
          </option>

          <option value="AZ">
            Title: A-Z
          </option>

          <option value="ZA">
            Title: Z-A
          </option>
        </select>
      </div>
    </aside>
  )
}

export default ProductFilters