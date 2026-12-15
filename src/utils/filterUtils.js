export function filterBySearch(items, search, fields) {
  const query = search.trim().toLowerCase()

  return items.filter((item) =>
    fields.some((field) =>
      String(item[field] || '').toLowerCase().includes(query)
    )
  )
}

export function filterByCategory(items, category, field) {
  if (category === 'All') return items

  return items.filter((item) => item[field] === category)
}

export function sortByPrice(items, order) {
  const result = [...items]

  if (order === 'low-high') {
    return result.sort((a, b) => a.price - b.price)
  }

  if (order === 'high-low') {
    return result.sort((a, b) => b.price - a.price)
  }

  return result
}

export function paginateItems(items, page, itemsPerPage = 4) {
  const start = (page - 1) * itemsPerPage

  return items.slice(start, start + itemsPerPage)
}