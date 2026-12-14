import { useState } from 'react'

function DiscoverCard({ category, event }) {
  const [imageFailed, setImageFailed] = useState(false)
  const isMovie = category === 'Movies'
  const image = isMovie ? event.poster : event.image

  return (
    <article className="discover-card">
      <div className="discover-card-image-wrap">
        {image && !imageFailed ? (
          <img
            src={image}
            alt={event.title || ''}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="discover-card-image-fallback">
            Image unavailable
          </div>
        )}
      </div>

      <div className="discover-card-content">
        <h3>{event.title || 'Title unavailable'}</h3>

        {isMovie ? (
          <>
            {event.releaseDate && (
              <p><strong>Release date:</strong> {event.releaseDate}</p>
            )}

            {Number.isFinite(event.rating) && (
              <p><strong>Rating:</strong> {event.rating}</p>
            )}

            {event.description && (
              <p className="discover-card-description">
                {event.description}
              </p>
            )}
          </>
        ) : (
          <>
            {event.date && (
              <p><strong>Date:</strong> {event.date}</p>
            )}

            {event.venue && (
              <p><strong>Venue:</strong> {event.venue}</p>
            )}

            {event.address && (
              <p><strong>Address:</strong> {event.address}</p>
            )}

            {event.price && (
              <p><strong>Ticket price:</strong> {event.price}</p>
            )}
          </>
        )}
      </div>
    </article>
  )
}

export default DiscoverCard