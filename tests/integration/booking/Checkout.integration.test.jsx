import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockPublicData, renderAppAt } from '../helpers'

async function navigateConcertBookingToPayment(user) {
  renderAppAt('/concerts')
  await screen.findByRole('heading', { name: 'Concerts Everyone Is Talking About' })
  await user.click(screen.getAllByRole('link', { name: /Book Now/ })[0])
  await screen.findByRole('heading', { name: 'Stray Kids: The dominATE Experience' })
  await user.click(screen.getByRole('button', { name: /Book Tickets/ }))
  await screen.findByRole('heading', { name: 'Select Your Seats' })
  await user.click(screen.getByRole('button', { name: 'A1, available seat' }))
  await user.click(screen.getByRole('button', { name: /Continue to Booking Summary/ }))
  await screen.findByRole('heading', { name: 'Booking Summary' })
  await user.click(screen.getByRole('button', { name: /Proceed to Payment/ }))
  await screen.findByRole('heading', { name: 'Payment' })
}

describe('checkout and ticket persistence', () => {
  beforeEach(() => {
    localStorage.clear()
    mockPublicData()
  })

  afterEach(() => {
    localStorage.clear()
  })

  test('validates simulated payment, confirms the booking, and shows its saved ticket', async () => {
    const user = userEvent.setup()
    await navigateConcertBookingToPayment(user)

    expect(screen.getByText('A1')).toBeInTheDocument()
    expect(screen.getByText('₹1600')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Pay ₹1600/ }))
    expect(screen.getByRole('alert')).toHaveTextContent('Please correct the highlighted field before continuing.')
    expect(localStorage.getItem('vibeBookings')).toBeNull()

    await user.type(screen.getByRole('textbox', { name: 'Demo UPI ID *' }), 'invalid-upi')
    await user.click(screen.getByRole('button', { name: /Pay ₹1600/ }))
    expect(screen.getByText('Enter a valid demo UPI ID, such as demo@upi.')).toBeInTheDocument()

    const upiInput = screen.getByRole('textbox', { name: 'Demo UPI ID *' })
    await user.clear(upiInput)
    await user.type(upiInput, 'demo@upi')
    await user.click(screen.getByRole('button', { name: /Pay ₹1600/ }))

    expect(await screen.findByRole('heading', { name: 'Booking Confirmed!' }, { timeout: 5000 })).toBeInTheDocument()
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem('vibeBookings'))).toHaveLength(1)
    })

    const [savedBooking] = JSON.parse(localStorage.getItem('vibeBookings'))
    expect(savedBooking).toMatchObject({
      type: 'concert',
      eventName: 'Stray Kids: The dominATE Experience',
      seats: ['A1'],
      total: 1600,
      paymentMethod: 'UPI',
      status: 'CONFIRMED',
    })
    expect(screen.getByText(savedBooking.bookingId)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Stray Kids: The dominATE Experience' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /View My Tickets/ }))
    expect(await screen.findByRole('heading', { name: 'My Tickets' })).toBeInTheDocument()
    expect(screen.getByText(savedBooking.bookingId)).toBeInTheDocument()
    expect(screen.queryByLabelText('Decorative ticket verification placeholder')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Clear All Tickets' }))
    expect(screen.getByRole('heading', { name: 'No tickets yet' })).toBeInTheDocument()
    expect(localStorage.getItem('vibeBookings')).toBeNull()
  })

  test('switches between card and cash options without real payment details', async () => {
    const user = userEvent.setup()
    await navigateConcertBookingToPayment(user)

    await user.click(screen.getByRole('radio', { name: /Credit \/ Debit Card/ }))
    expect(screen.getByRole('textbox', { name: 'Demo approval code *' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Pay ₹1600/ }))
    expect(screen.getByText('Please enter the demo approval code.')).toBeInTheDocument()
    await user.type(screen.getByRole('textbox', { name: 'Demo approval code *' }), 'INVALID')
    await user.click(screen.getByRole('button', { name: /Pay ₹1600/ }))
    expect(screen.getByText('Enter the demo approval code VIBE-DEMO.')).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: /Cash \/ Pay at Venue/ }))
    expect(screen.getByText(/pay at the venue according to the event's payment policy/i)).toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'Demo approval code *' })).not.toBeInTheDocument()
    expect(localStorage.getItem('vibeBookings')).toBeNull()
  })
})
