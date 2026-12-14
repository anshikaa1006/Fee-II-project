const discoverMoviesUrl = '/tmdb-api/3/discover/movie'

export async function fetchDiscoverMoviesPage(page = 1, signal) {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error('The TMDB page number must be a positive integer.')
  }

  const url = `${discoverMoviesUrl}?page=${page}`
  const response = signal ? await fetch(url, { signal }) : await fetch(url)
  let result

  try {
    result = await response.json()
  } catch {
    if (!response.ok) {
      throw new Error(`TMDB request failed with status ${response.status}.`)
    }

    throw new Error('TMDB returned an invalid response.')
  }

  if (!response.ok) {
    throw new Error(result.status_message || `TMDB request failed with status ${response.status}.`)
  }

  if (!Array.isArray(result.results)) {
    throw new Error('TMDB returned an unexpected response.')
  }

  return {
    events: result.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null,
      description: movie.overview,
      releaseDate: movie.release_date,
      rating: movie.vote_average,
    })),
    page: result.page ?? null,
    totalPages: result.total_pages ?? null,
  }
}

export async function fetchDiscoverMovies(page = 1) {
  const result = await fetchDiscoverMoviesPage(page)
  return result.events
}
