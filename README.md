
# VIBE - Event Ticket Booking System

VIBE is a React-based event ticket booking application developed
as part of our Front End Engineering-II college project.

Users can explore movies, concerts and comedy shows, select seats,
book tickets and view their bookings.

## Technologies Used

- HTML
- CSS
- JavaScript
- React
- Vite
- React Router
- Context API
- LocalStorage
- TMDB API
- SerpApi

## Features

- Movies, Concerts and Comedy sections
- Event details
- Seat selection
- Booking summary
- Simulated payment and booking confirmation
- My Tickets
- User authentication
- Discover Events section
- REST API integration
- Loading, success, empty and error states
- Retry functionality
- Infinite scrolling for movies

## REST API Integration

The Discover section uses two external APIs:

- TMDB API for movie information.
- SerpApi Google Events API for concerts and comedy events.

The useDiscoverEvents custom hook manages API data, loading,
errors, category switching, retry and pagination.

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` in the project root.

Add valid API keys:

```env
TMDB_API_KEY=
SERPAPI_API_KEY=
```

Keep actual API keys in `.env`.

Do not commit or publicly share this file.

### 3. Run the project

```bash
npm run dev
```

Open the localhost URL displayed in the terminal.

### 4. Check code quality

```bash
npm run lint
```

### 5. Build the project

```bash
npm run build
```

## API Configuration

TMDB requests use Vite's `/tmdb-api` development proxy.

SerpApi requests use Vite's `/serp-api` development proxy.

API keys are added on the server side of the development proxy
and are not included in the browser code.

The API utility files are:

- `src/utils/tmdbApi.js`
- `src/utils/serpApi.js`

The reusable API-fetching hook is:

- `src/hooks/useDiscoverEvents.js`

## Important Notes

- Restart the development server after changing `.env`.
- API results depend on network connectivity and valid API keys.
- SerpApi requests are subject to API usage limits.
- Infinite scrolling is supported for TMDB movies.
- Discover events currently provide event information only.
- Existing bookings use VIBE's local demonstration catalogue.
- Production API access requires server-side proxy configuration
  on the hosting platform.
