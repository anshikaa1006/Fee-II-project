import { cleanup, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  comedyFixtures,
  jsonResponse,
  mockPublicData,
  renderAppAt,
} from '../helpers'

describe('comedy booking journey', () => {
  beforeEach(() => {
    localStorage.clear()
    mockPublicData()
  })

  afterEach(() => {
    localStorage.clear()
  })

  test('selects and deselects available seats and reviews a comedy booking', async () => {
    const user = userEvent.setup()
    renderAppAt('/comedy')

    await screen.findByRole('heading', { name: 'Comedy Shows' })
    await user.click(screen.getAllByRole('link', { name: /Book Now/ })[0])

    expect(await screen.findByRole('heading', { name: 'Comedy Night Live', level: 1 })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Book Tickets/ }))

    expect(await screen.findByRole('heading', { name: 'Select Your Seats' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'A2, booked seat' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'A1, available seat' }))
    await user.click(screen.getByRole('button', { name: 'A3, available seat' }))
    await user.click(screen.getByRole('button', { name: 'A3, selected seat' }))
    await user.click(screen.getByRole('button', { name: 'A3, available seat' }))

    expect(screen.getByText('A1, A3')).toBeInTheDocument()
    expect(screen.getByText('₹1098')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Continue to Booking Summary/ }))

    expect(await screen.findByRole('heading', { name: 'Booking Summary' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Comedy Night Live' })).toBeInTheDocument()
    expect(screen.getByText('₹499 × 2')).toBeInTheDocument()
    expect(screen.getByText('₹998')).toBeInTheDocument()
    expect(screen.getByText('₹100')).toBeInTheDocument()
    expect(screen.getByText('₹1098')).toBeInTheDocument()
  })

  test('renders loading, empty, and retryable error states for comedy shows', async () => {
    const fetchMock = mockPublicData({
      '/comedy.json': () => new Promise(() => {}),
    })
    renderAppAt('/comedy')
    expect(await screen.findByRole('heading', { name: 'Loading Comedy Shows...' })).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith('/comedy.json', expect.any(Object))

    cleanup()
    mockPublicData({ '/comedy.json': [] })
    renderAppAt('/comedy')
    expect(await screen.findByRole('heading', { name: 'No comedy shows are currently available.' })).toBeInTheDocument()

    cleanup()
    let attempts = 0
    mockPublicData({
      '/comedy.json': () => {
        attempts += 1
        return Promise.resolve(
          attempts === 1
            ? jsonResponse(null, { ok: false, status: 503 })
            : jsonResponse(comedyFixtures),
        )
      },
    })
    renderAppAt('/comedy')
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load comedy shows.')
    await userEvent.setup().click(screen.getByRole('button', { name: 'Try Again' }))

    expect(await screen.findAllByText('Comedy Night Live', { exact: true })).toHaveLength(2)
    expect(attempts).toBe(2)
  })
})
