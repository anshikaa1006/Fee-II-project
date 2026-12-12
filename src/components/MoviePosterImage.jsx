import { useState } from 'react'

function MoviePosterImage({ src, alt, title = alt }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (!src || imageFailed) {
    return (
      <div className="movie-image-fallback" role="img" aria-label={`Poster unavailable for ${title}`}>
        <span aria-hidden="true">{title}</span>
        <small>POSTER UNAVAILABLE</small>
      </div>
    )
  }

  return <img src={src} alt={alt} onError={() => setImageFailed(true)} />
}

export default MoviePosterImage
