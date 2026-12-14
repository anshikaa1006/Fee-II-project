export async function fetchSerpEvents(category, signal) {
  const query = category.toLowerCase() === 'concerts'
    ? 'concerts in India'
    : 'stand up comedy shows in India'

  const response = await fetch(
    `/serp-api/search?engine=google_events&q=${encodeURIComponent(query)}`,
    { signal }
  )

  if (response.status === 429) {
    throw new Error('API search limit reached.')
  }

  if (!response.ok) {
    throw new Error('Unable to fetch events from SerpApi.')
  }

  const data = await response.json()

  if (data.error) {
    throw new Error('Unable to fetch events from SerpApi.')
  }

  const events = data.events_results || []

  return events.map((event) => ({
    id: `${event.title}-${event.date?.when || event.date?.start_date}-${event.address?.join('-')}`,
    title: event.title,
    image: event.thumbnail || '',
    date: event.date?.when || event.date?.start_date || '',
    venue: event.venue?.name || '',
    address: event.address?.join(', ') || '',
    price: event.price || '',
  }))
}