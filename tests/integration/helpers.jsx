import { render } from '@testing-library/react'
import App from '../../src/App'
import movies from '../../public/movies.json'
import concerts from '../../public/concerts.json'
import comedyShows from '../../public/comedy.json'

jest.setTimeout(30000)

const publicResources = {
  '/movies.json': movies,
  '/concerts.json': concerts,
  '/comedy.json': comedyShows,
}

export const movieFixture = movies
export const concertFixtures = concerts
export const comedyFixtures = comedyShows

export function jsonResponse(data, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    json: jest.fn().mockResolvedValue(data),
  }
}

export function mockPublicData(overrides = {}) {
  globalThis.fetch = jest.fn((url) => {
    const path = new URL(String(url), window.location.origin).pathname
    const response = Object.hasOwn(overrides, path)
      ? overrides[path]
      : publicResources[path]

    if (typeof response === 'function') return response(url)
    if (response && typeof response.then === 'function') return response
    if (response && typeof response.json === 'function') return Promise.resolve(response)
    return Promise.resolve(jsonResponse(response))
  })

  return globalThis.fetch
}

export function renderAppAt(path) {
  window.history.replaceState({}, '', path)
  return render(<App />)
}
