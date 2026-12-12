import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Breadcrumbs from '../../../src/components/Breadcrumbs'

describe('Breadcrumbs', () => {
  test('renders earlier items as links and marks the current page', () => {
    render(
      <MemoryRouter>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Concerts', to: '/concerts' },
            { label: 'Sound Wave' },
          ]}
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Concerts' })).toHaveAttribute('href', '/concerts')
    expect(screen.getByText('Sound Wave')).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByRole('link', { name: 'Sound Wave' })).not.toBeInTheDocument()
  })

  test('keeps the final item as the current page even when it has a destination', () => {
    render(
      <MemoryRouter>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Tickets', to: '/tickets' }]} />
      </MemoryRouter>,
    )

    expect(screen.getByText('Tickets')).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByRole('link', { name: 'Tickets' })).not.toBeInTheDocument()
  })
})
