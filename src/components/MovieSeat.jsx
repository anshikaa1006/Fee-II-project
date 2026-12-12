import { memo } from 'react'

function MovieSeat({ seatId, status, onClick }) {
  return (
    <button
      type="button"
      className={`movie-seat movie-seat-${status}`}
      onClick={() => onClick(seatId)}
      disabled={status === 'booked'}
      aria-label={`${seatId}, ${status} seat`}
      aria-pressed={status === 'selected'}
    >
      {seatId}
    </button>
  )
}

export default memo(MovieSeat)
