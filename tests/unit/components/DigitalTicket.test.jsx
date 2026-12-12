import { fireEvent, render, screen } from '@testing-library/react'
import DigitalTicket from '../../../src/components/DigitalTicket'

const booking = {
  type: 'concert',
  category: 'Live Music',
  eventName: 'Sound Wave',
  artist: 'The Example Band',
  image: '/sound-wave.jpg',
  date: '12 December',
  time: '8:00 PM',
  venue: 'Open Grounds',
  city: 'Mumbai',
  seats: ['A1', 'A2'],
  bookingId: 'VIBE-123',
  total: 2400,
  paymentMethod: 'UPI',
  status: 'CONFIRMED',
}

describe('DigitalTicket', () => {
  test('renders booking details and the verification area', () => {
    render(<DigitalTicket booking={booking} />)

    expect(screen.getByRole('heading', { name: 'Sound Wave' })).toBeInTheDocument()
    expect(screen.getByText('CONCERT · Live Music')).toBeInTheDocument()
    expect(screen.getByText('A1, A2')).toBeInTheDocument()
    expect(screen.getByText('VIBE-123')).toBeInTheDocument()
    expect(screen.getByText('₹2400')).toBeInTheDocument()
    expect(screen.getByLabelText('Decorative ticket verification placeholder')).toBeInTheDocument()
  })

  test('omits verification details in compact mode', () => {
    render(<DigitalTicket booking={booking} compact />)

    expect(screen.getByRole('article')).toHaveClass('digital-ticket-compact')
    expect(screen.queryByLabelText('Decorative ticket verification placeholder')).not.toBeInTheDocument()
  })

  test('shows movie and fallback details when booking data is incomplete or its image fails', () => {
    render(
      <DigitalTicket
        booking={{ type: 'movie', name: 'The Movie', performer: 'Film Cast', seats: [], image: '/movie.jpg' }}
      />,
    )

    fireEvent.error(screen.getByRole('img', { name: 'Film Cast at The Movie' }))

    expect(screen.getByRole('article')).toHaveClass('movie-ticket-card')
    expect(screen.getAllByText('MOVIE')).toHaveLength(2)
    expect(screen.getByText('FC')).toBeInTheDocument()
    expect(screen.getByText('General admission')).toBeInTheDocument()
    expect(screen.getByText('Pending')).toBeInTheDocument()
    expect(screen.getByText('₹0')).toBeInTheDocument()
    expect(screen.getByText('Demo')).toBeInTheDocument()
    expect(screen.getByText('LIVE EVENT')).toBeInTheDocument()
  })
})
