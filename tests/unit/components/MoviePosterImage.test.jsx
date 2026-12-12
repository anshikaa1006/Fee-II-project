import { fireEvent, render, screen } from '@testing-library/react'
import MoviePosterImage from '../../../src/components/MoviePosterImage'

describe('MoviePosterImage', () => {
  test('shows the event image with its accessible name', () => {
    render(<MoviePosterImage src="/movie-poster.jpg" alt="Avengers: Endgame" />)

    expect(screen.getByRole('img', { name: 'Avengers: Endgame' })).toHaveAttribute(
      'src',
      '/movie-poster.jpg',
    )
  })

  test('uses an accessible VIBE-styled fallback when the image fails', () => {
    render(<MoviePosterImage src="/missing-poster.jpg" alt="Avengers: Endgame" />)

    fireEvent.error(screen.getByRole('img', { name: 'Avengers: Endgame' }))

    expect(screen.getByRole('img', {
      name: 'Poster unavailable for Avengers: Endgame',
    })).toBeInTheDocument()
    expect(screen.getByText('POSTER UNAVAILABLE')).toBeInTheDocument()
  })
})
