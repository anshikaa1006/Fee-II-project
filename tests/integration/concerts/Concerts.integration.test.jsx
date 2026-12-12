import { cleanup, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  concertFixtures,
  jsonResponse,
  mockPublicData,
  renderAppAt,
} from '../helpers'

describe('concert booking journey', () => {
  beforeEach(() => {
    localStorage.clear()
    mockPublicData()
  })

  afterEach(() => {
    localStorage.clear()
  })

  test('navigates from a concert listing through seat selection to its summary', async () => {
    const user = userEvent.setup()
    renderAppAt('/concerts')

    await screen.findByRole('heading', { name: 'Concerts Everyone Is Talking About' })
    await user.click(screen.getAllByRole('link', { name: /Book Now/ })[0])

    expect(await screen.findByRole('heading', { name: 'Stray Kids: The dominATE Experience', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('₹1500')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Book Tickets/ }))

    expect(await screen.findByRole('heading', { name: 'Select Your Seats' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'A3, booked seat' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'A1, available seat' }))
    await user.click(screen.getByRole('button', { name: 'A2, available seat' }))
    await user.click(screen.getByRole('button', { name: 'A2, selected seat' }))

    expect(screen.getByRole('button', { name: 'A1, selected seat' })).toBeInTheDocument()
    expect(screen.getAllByText('₹1500')).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: /Continue to Booking Summary/ }))

    expect(await screen.findByRole('heading', { name: 'Booking Summary' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Stray Kids: The dominATE Experience' })).toBeInTheDocument()
    expect(screen.getByText('₹1500 × 1')).toBeInTheDocument()
    expect(screen.getByText('₹1600')).toBeInTheDocument()
  })

  test('renders loading, empty, and retryable error states for concerts', async () => {
    const fetchMock = mockPublicData({
      '/concerts.json': () => new Promise(() => {}),
    })
    renderAppAt('/concerts')
    expect(await screen.findByRole('heading', { name: 'Finding your next live experience...' })).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith('/concerts.json', expect.any(Object))

    cleanup()
    mockPublicData({ '/concerts.json': [] })
    renderAppAt('/concerts')
    expect(await screen.findByRole('heading', { name: 'No concerts are currently available.' })).toBeInTheDocument()

    cleanup()
    let attempts = 0
    mockPublicData({
      '/concerts.json': () => {
        attempts += 1
        return Promise.resolve(
          attempts === 1
            ? jsonResponse(null, { ok: false, status: 503 })
            : jsonResponse(concertFixtures),
        )
      },
    })
    renderAppAt('/concerts')
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load concerts.')
    await userEvent.setup().click(screen.getByRole('button', { name: 'Try Again' }))

    expect(await screen.findAllByRole('heading', { name: 'Stray Kids: The dominATE Experience' })).toHaveLength(2)
    expect(attempts).toBe(2)
  })
})
