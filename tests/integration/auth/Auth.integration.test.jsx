import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockPublicData, renderAppAt } from '../helpers'

describe('authentication integration', () => {
  beforeEach(() => {
    localStorage.clear()
    mockPublicData()
  })

  afterEach(() => {
    localStorage.clear()
  })

  test('validates login input, persists a successful demo login, and logs out', async () => {
    const user = userEvent.setup()
    renderAppAt('/login')

    await screen.findByRole('button', { name: /Login/ })
    await user.click(screen.getByRole('button', { name: /Login/ }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please correct the highlighted fields.')
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter your email.')).toBeInTheDocument()

    await user.type(screen.getByRole('textbox', { name: /Name \*/ }), ' Anshi ')
    await user.type(screen.getByRole('textbox', { name: /Email \*/ }), 'invalid-email')
    await user.click(screen.getByRole('button', { name: /Login/ }))
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()

    const emailInput = screen.getByRole('textbox', { name: /Email \*/ })
    await user.clear(emailInput)
    await user.type(emailInput, 'anshi@example.com')
    await user.click(screen.getByRole('button', { name: /Login/ }))

    expect(await screen.findByText('Hi, Anshi')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('vibeUser'))).toEqual({
      name: 'Anshi',
      email: 'anshi@example.com',
      isLoggedIn: true,
    })
    const navigation = within(screen.getByRole('banner')).getByRole('navigation')
    expect(within(navigation).queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Logout' }))

    expect(localStorage.getItem('vibeUser')).toBeNull()
    expect(within(navigation).getByRole('link', { name: 'Login' })).toBeInTheDocument()
    expect(screen.queryByText('Hi, Anshi')).not.toBeInTheDocument()
  })

  test('restores a saved user after the application is mounted again', async () => {
    const user = userEvent.setup()
    const firstMount = renderAppAt('/login')

    await user.type(screen.getByRole('textbox', { name: /Name \*/ }), 'Sam')
    await user.type(screen.getByRole('textbox', { name: /Email \*/ }), 'sam@example.com')
    await user.click(screen.getByRole('button', { name: /Login/ }))
    expect(await screen.findByText('Hi, Sam')).toBeInTheDocument()

    firstMount.unmount()
    renderAppAt('/')

    expect(await screen.findByText('Hi, Sam')).toBeInTheDocument()
    const navigation = within(screen.getByRole('banner')).getByRole('navigation')
    expect(within(navigation).queryByRole('link', { name: 'Login' })).not.toBeInTheDocument()
  })

  test('allows access to My Tickets as a guest because no protected route is configured', async () => {
    renderAppAt('/my-tickets')

    expect(await screen.findByRole('heading', { name: 'My Tickets' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'No tickets yet' })).toBeInTheDocument()
    expect(localStorage.getItem('vibeUser')).toBeNull()
  })
})
