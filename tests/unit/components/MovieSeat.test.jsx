import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MovieSeat from '../../../src/components/MovieSeat'

describe('MovieSeat', () => {
  test('updates its status and passes the seat ID to its callback', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()
    const { rerender } = render(
      <MovieSeat seatId="A1" status="available" onClick={onClick} />,
    )

    rerender(<MovieSeat seatId="A1" status="selected" onClick={onClick} />)

    const selectedSeat = screen.getByRole('button', { name: 'A1, selected seat' })
    expect(selectedSeat).toHaveAttribute('aria-pressed', 'true')

    await user.click(selectedSeat)

    expect(onClick).toHaveBeenCalledWith('A1')
  })
})
