import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockPublicData, renderAppAt } from '../helpers'

describe('application navigation and shared UI', () => {
  beforeEach(() => {
    localStorage.clear()
    mockPublicData()
  })

  afterEach(() => {
    localStorage.clear()
  })

  test('opens the mobile navigation and follows its Movies link', async () => {
    const user = userEvent.setup()
    renderAppAt('/')

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' })
    await user.click(menuButton)
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')

    const header = screen.getByRole('banner')
    await user.click(within(header).getByRole('link', { name: 'Movies' }))

    expect(await screen.findByRole('heading', { name: 'Lights. Camera. Book!' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false')
    expect(within(header).getByRole('link', { name: 'Movies' })).toHaveClass('active')
  })

  test('renders footer navigation links for the three event categories', () => {
    renderAppAt('/login')

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'Movies' })).toHaveAttribute('href', '/movies')
    expect(within(footer).getByRole('link', { name: 'Concerts' })).toHaveAttribute('href', '/concerts')
    expect(within(footer).getByRole('link', { name: 'Comedy & Theatre' })).toHaveAttribute('href', '/comedy')
  })

  test('shows the not-found page and returns to a working movie listing', async () => {
    const user = userEvent.setup()
    renderAppAt('/not-a-route')

    expect(await screen.findByRole('heading', { name: 'Looks like this event went off the map.' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Explore Events' }))

    expect(await screen.findByRole('heading', { name: 'Lights. Camera. Book!' })).toBeInTheDocument()
  })
})
