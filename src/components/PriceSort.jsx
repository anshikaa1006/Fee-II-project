function PriceSort({ value, onChange }) {
  return (
    <div className="vibe-price-sort">
      <label htmlFor="price-sort">Sort by Price</label>

      <select
        id="price-sort"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="default">Default</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
      </select>
    </div>
  )
}

export default PriceSort