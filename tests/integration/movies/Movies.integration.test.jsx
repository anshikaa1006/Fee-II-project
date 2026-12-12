import { cleanup, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  jsonResponse,
  mockPublicData,
  movieFixture,
  renderAppAt,
} from '../helpers'

describe('movie booking journey', () => {
  beforeEach(() => {
    localStorage.clear()
    mockPublicData()
  })

  afterEach(() => {
    localStorage.clear()
  })

  test('searches, opens details, toggles seats, and reviews a priced booking', async () => {
    const user = userEvent.setup()
    renderAppAt('/movies')

    await screen.findByRole('heading', { name: 'Now Showing' })
    await user.type(screen.getByPlaceholderText('Search by movie or genre'), 'Interstellar')
    await user.click(screen.getByRole('button', { name: 'Book Tickets' }))

    expect(await screen.findByRole('heading', { name: 'Interstellar', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('PVR Icon')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Book Tickets' }))

    const firstSeat = await screen.findByRole('button', { name: 'A1, available seat' })
    expect(screen.getByRole('button', { name: /Continue to Booking Summary/ })).toBeDisabled()

    await user.click(firstSeat)
    expect(screen.getByRole('button', { name: 'A1, selected seat' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: 'A2, available seat' }))
    await user.click(screen.getByRole('button', { name: 'A2, selected seat' }))
    expect(screen.getByRole('button', { name: 'A1, selected seat' })).toBeInTheDocument()
    expect(screen.getByText('₹350')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Continue to Booking Summary/ }))

    expect(await screen.findByRole('heading', { name: 'Booking Summary' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Interstellar' })).toBeInTheDocument()
    expect(screen.getByText('₹250 × 1')).toBeInTheDocument()
    expect(screen.getByText('₹350')).toBeInTheDocument()
    expect(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByText('Booking Summary')).toBeInTheDocument()
  })

  test('renders loading, empty, and recoverable error states for the movie list', async () => {
    const pendingFetch = mockPublicData({
      '/movies.json': () => new Promise(() => {}),
    })
    renderAppAt('/movies')
    expect(await screen.findByRole('heading', { name: 'Loading Movies...' })).toBeInTheDocument()
    expect(pendingFetch).toHaveBeenCalledWith('/movies.json', expect.any(Object))

    cleanup()
    mockPublicData({ '/movies.json': [] })
    renderAppAt('/movies')
    expect(await screen.findByRole('heading', { name: 'No movies are currently available.' })).toBeInTheDocument()

    cleanup()
    let attempts = 0
    mockPublicData({
      '/movies.json': () => {
        attempts += 1
        return Promise.resolve(
          attempts === 1
            ? jsonResponse(null, { ok: false, status: 503 })
            : jsonResponse(movieFixture),
        )
      },
    })
    renderAppAt('/movies')
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load movies.')
    await userEvent.setup().click(screen.getByRole('button', { name: 'Try Again' }))

    expect(await screen.findByRole('heading', { name: 'Avengers: Endgame' })).toBeInTheDocument()
    expect(attempts).toBe(2)
  })

  test('offers a route back to movies when the requested title does not exist', async () => {
    const user = userEvent.setup()
    renderAppAt('/movie/unknown-title')

    expect(await screen.findByRole('heading', { name: 'Movie not found.' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Back to Movies' }))

    expect(await screen.findByRole('heading', { name: 'Lights. Camera. Book!' })).toBeInTheDocument()
  })
})
