export default function Toolbar({
  locations,
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  onClearFilters,
  hasActiveFilters,
}) {
  return (
    <section className="toolbar" aria-label="Search and filter hotels">
      <div className="toolbar__row">
        <div className="field field--grow">
          <label htmlFor="search" className="field__label">
            Search
          </label>
          <input
            id="search"
            type="search"
            className="field__input"
            placeholder="Hotel name or city..."
            value={filters.query}
            onChange={(e) => onFilterChange({ query: e.target.value })}
          />
        </div>

        <div className="field">
          <label htmlFor="location" className="field__label">
            Location
          </label>
          <select
            id="location"
            className="field__input"
            value={filters.location}
            onChange={(e) => onFilterChange({ location: e.target.value })}
          >
            <option value="">All cities</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="sort" className="field__label">
            Sort by
          </label>
          <select
            id="sort"
            className="field__input"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
            <option value="rating-asc">Rating: Low to High</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="toolbar__row toolbar__row--sliders">
        <div className="field field--grow">
          <label htmlFor="maxPrice" className="field__label">
            Max price: ₹{filters.maxPrice.toLocaleString('en-IN')}
          </label>
          <input
            id="maxPrice"
            type="range"
            min="1000"
            max="10000"
            step="100"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
            className="field__range"
          />
        </div>

        <div className="field field--grow">
          <label htmlFor="minRating" className="field__label">
            Minimum rating: {filters.minRating.toFixed(1)}+
          </label>
          <input
            id="minRating"
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={filters.minRating}
            onChange={(e) => onFilterChange({ minRating: Number(e.target.value) })}
            className="field__range"
          />
        </div>

        {hasActiveFilters && (
          <button type="button" className="clear-btn" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
    </section>
  )
}
