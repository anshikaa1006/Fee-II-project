import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Seat from '../../../src/components/Seat'

describe('Seat', () => {
  test('calls the selection callback with the seat ID when clicked', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()
    render(<Seat seatId="A1" status="available" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: 'A1, available seat' }))

    expect(onClick).toHaveBeenCalledWith('A1')
  })

  test('exposes selected state as pressed', () => {
    render(<Seat seatId="B2" status="selected" onClick={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'B2, selected seat' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  test('disables booked seats', () => {
    render(<Seat seatId="C3" status="booked" onClick={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'C3, booked seat' })).toBeDisabled()
  })

  test('updates the rendered state when its status prop changes', () => {
    const onClick = jest.fn()
    const { rerender } = render(
      <Seat seatId="A1" status="available" onClick={onClick} />,
    )

    rerender(<Seat seatId="A1" status="selected" onClick={onClick} />)

    expect(screen.getByRole('button', { name: 'A1, selected seat' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })
})
