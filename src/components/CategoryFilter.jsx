function CategoryFilter({ options, value, onChange, label = 'Category' }) {
  return (
    <div className="vibe-category-filter">
      <label>{label}</label>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="All">All</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

export default CategoryFilter