import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ConcertCard from '../../../src/components/ConcertCard'

const concert = {
  id: 'sound-wave',
  name: 'Sound Wave',
  artist: 'The Example Band',
  category: 'Live Music',
  date: '12 December',
  time: '8:00 PM',
  venue: 'Open Grounds',
  city: 'Mumbai',
  price: 1200,
  availableSeats: 20,
  image: '/sound-wave.jpg',
}

describe('ConcertCard', () => {
  test('shows low-seat availability and featured styling', () => {
    render(
      <MemoryRouter>
        <ConcertCard concert={concert} featured />
      </MemoryRouter>,
    )

    expect(screen.getByRole('article')).toHaveClass('concert-card-featured')
    expect(screen.getByText('Only 20 seats left')).toHaveClass('is-low')
    expect(screen.getByRole('heading', { name: 'Sound Wave' })).toBeInTheDocument()
  })

  test('renders the booking link and artist initials after an image error', () => {
    render(
      <MemoryRouter>
        <ConcertCard concert={{ ...concert, availableSeats: 75 }} />
      </MemoryRouter>,
    )

    fireEvent.error(screen.getByRole('img', { name: 'The Example Band performing at Sound Wave' }))

    expect(screen.getByLabelText('The Example Band concert placeholder')).toBeInTheDocument()
    expect(screen.getByText('TEB')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Book Now/ })).toHaveAttribute(
      'href',
      '/concerts/sound-wave',
    )
    expect(screen.getByText('75 seats left')).not.toHaveClass('is-low')
  })

  test('updates when concert data changes', () => {
    const { rerender } = render(
      <MemoryRouter>
        <ConcertCard concert={concert} />
      </MemoryRouter>,
    )

    rerender(
      <MemoryRouter>
        <ConcertCard concert={{ ...concert, availableSeats: 75 }} />
      </MemoryRouter>,
    )

    expect(screen.getByText('75 seats left')).toBeInTheDocument()
  })
})
