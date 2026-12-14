import { useEffect, useRef, useState } from 'react'
import Breadcrumbs from '../components/Breadcrumbs'
import DiscoverCard from '../components/DiscoverCard'
import useDiscoverEvents from '../hooks/useDiscoverEvents'

const categories = ['Movies', 'Concerts', 'Comedy']

function Discover() {
  const [category, setCategory] = useState('Movies')
  const eventListRef = useRef(null)
  const scrollStateRef = useRef(null)
  const {
    data,
    loading,
    error,
    retry,
    loadingMore,
    moreError,
    hasMore,
    loadMore,
  } = useDiscoverEvents(category)

  useEffect(() => {
    scrollStateRef.current = { loading, error, loadingMore, moreError, hasMore, loadMore }
  }, [error, hasMore, loadMore, loading, loadingMore, moreError])

  useEffect(() => {
    let loadedAtBottom = false

    const handleScroll = () => {
      const eventList = eventListRef.current
      if (!eventList) return

      const isNearBottom = eventList.getBoundingClientRect().bottom <= window.innerHeight + 300

      if (!isNearBottom) {
        loadedAtBottom = false
        return
      }

      const scrollState = scrollStateRef.current
      if (
        loadedAtBottom
        || scrollState.loading
        || scrollState.error
        || scrollState.loadingMore
        || scrollState.moreError
        || !scrollState.hasMore
      ) return

      loadedAtBottom = true
      scrollState.loadMore()
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [category])

  return (
    <div className="discover-page">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Discover Events' }]} />

      <section className="container discover-content">
        <header className="discover-header">
          <p className="section-label">Explore VIBE</p>
          <h1 className="page-title">Discover Events</h1>
          <p className="discover-description">
            Find movies, concerts and comedy events to make your next outing memorable.
          </p>
        </header>

        <div className="discover-categories" role="group" aria-label="Event category">
          {categories.map((option) => (
            <button
              type="button"
              key={option}
              className={category === option ? 'primary-btn' : 'secondary-btn'}
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <section className="discover-results" aria-live="polite">
          <h2 className="section-label">{category}</h2>
          {loading ? (
            <p className="discover-status">Loading {category.toLowerCase()}...</p>
          ) : error ? (
            <div className="discover-error-state">
              <p className="discover-status" role="alert">{error}</p>
              <button type="button" className="primary-btn" onClick={retry} disabled={loading}>
                Try Again
              </button>
            </div>
          ) : data.length === 0 ? (
            <p className="discover-status">No {category.toLowerCase()} found.</p>
          ) : (
            <>
              <div className="discover-card-grid" ref={eventListRef}>
                {data.map((event, index) => (
                  <DiscoverCard
                    key={`${category}-${event.id ?? index}`}
                    category={category}
                    event={event}
                  />
                ))}
              </div>
              {loadingMore && (
                <p className="discover-status discover-pagination-state">
                  Loading more events...
                </p>
              )}
              {moreError && (
                <div className="discover-error-state discover-pagination-state">
                  <p className="discover-status" role="alert">{moreError}</p>
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={loadMore}
                    disabled={loadingMore}
                  >
                    Try Again
                  </button>
                </div>
              )}
              {!hasMore && !loadingMore && !moreError && (
                <p className="discover-status discover-pagination-state">
                  All available events have been loaded.
                </p>
              )}
            </>
          )}
        </section>
      </section>
    </div>
  )
}

export default Discover
