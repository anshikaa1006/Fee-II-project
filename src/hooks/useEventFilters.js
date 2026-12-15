import { useMemo, useState } from 'react'
import useDebounce from './useDebounce'

function useEventFilters(items, options = {}) {
  const {
    searchFields = [],
    categoryField = 'category',
    itemsPerPage = 4,
  } = options

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)

  const debouncedSearch = useDebounce(search, 500)

  const categories = useMemo(() => {
    return [...new Set(
      items.map((item) => item[categoryField]).filter(Boolean)
    )]
  }, [items, categoryField])

  const filteredItems = useMemo(() => {
    let result = items.filter((item) => {
      const searchableText = searchFields
        .map((field) => item[field] || '')
        .join(' ')
        .toLowerCase()

      const matchesSearch = searchableText.includes(
        debouncedSearch.trim().toLowerCase()
      )

      const matchesCategory =
        category === 'All' || item[categoryField] === category

      return matchesSearch && matchesCategory
    })

    if (sort === 'low-high') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sort === 'high-low') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [items, searchFields, categoryField, debouncedSearch, category, sort])

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return {
    search,
    setSearch: (value) => {
      setSearch(value)
      setCurrentPage(1)
    },

    category,
    setCategory: (value) => {
      setCategory(value)
      setCurrentPage(1)
    },

    sort,
    setSort: (value) => {
      setSort(value)
      setCurrentPage(1)
    },

    currentPage,
    setCurrentPage,
    categories,
    filteredItems,
    paginatedItems,
    totalPages,
  }
}

export default useEventFilters