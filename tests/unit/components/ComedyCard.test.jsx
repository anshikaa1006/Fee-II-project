import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ComedyCard from '../../../src/components/ComedyCard'

const show = {
  id: 'laugh-night',
  name: 'Laugh Night',
  performer: 'Asha Rao',
  category: 'Stand-up',
  date: '12 December',
  time: '7:00 PM',
  venue: 'City Hall',
  city: 'Pune',
  price: 499,
  availableSeats: 24,
  image: '/laugh-night.jpg',
}

describe('ComedyCard', () => {
  test('renders show information and both detail and booking links', () => {
    render(
      <MemoryRouter>
        <ComedyCard show={show} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('img', { name: 'Laugh Night' })).toHaveAttribute(
      'src',
      '/laugh-night.jpg',
    )
    expect(screen.getByText('Asha Rao')).toBeInTheDocument()
    expect(screen.getByText('₹499')).toBeInTheDocument()
    expect(screen.getByText('24 seats available')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Details' })).toHaveAttribute(
      'href',
      '/comedy/laugh-night',
    )
    expect(screen.getByRole('link', { name: /Book Now/ })).toHaveAttribute(
      'href',
      '/comedy/laugh-night',
    )
  })

  test('uses performer initials when the image fails to load', () => {
    render(
      <MemoryRouter>
        <ComedyCard show={{ ...show, image: '' }} />
      </MemoryRouter>,
    )

    expect(screen.getByText('AR')).toBeInTheDocument()
    expect(screen.getByText('COMEDY')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  test('updates when show data changes', () => {
    const { rerender } = render(
      <MemoryRouter>
        <ComedyCard show={show} />
      </MemoryRouter>,
    )

    rerender(
      <MemoryRouter>
        <ComedyCard show={{ ...show, price: 799 }} />
      </MemoryRouter>,
    )

    expect(screen.getByText('₹799')).toBeInTheDocument()
  })
})
