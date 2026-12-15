import { useRef } from 'react'

function SearchBar({ value, onChange, placeholder }) {
  const inputRef = useRef(null)

  const handleClear = () => {
    onChange('')
    inputRef.current.focus()
  }

  return (
    <div className="vibe-search-bar">
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />

      {value && (
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      )}
    </div>
  )
}

export default SearchBar