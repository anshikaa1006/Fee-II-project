# VIBE — Event and Ticket Booking System

VIBE is a responsive, React single-page application for discovering events and completing a simulated ticket-booking journey. Users can browse movies, concerts, and comedy shows, review event details, choose seats, complete a demo checkout, and view locally saved digital tickets.

**Live deployment:** [https://vibe-pe-iii.vercel.app](https://vibe-pe-iii.vercel.app)

> VIBE is a frontend demonstration. It has no production booking backend, payment processor, or server-side account system. All checkout values must be fictional.

## Project objectives

- Present event listings and details through a clear, responsive interface.
- Demonstrate a complete event discovery, seat selection, summary, and checkout flow.
- Provide simulated login and locally stored digital tickets for a frontend-only demonstration.
- Keep navigation responsive and provide loading, not-found, and route-error handling.
- Validate the interface with focused unit, integration, and browser-based checks.

## Technology stack

| Area | Technologies |
| --- | --- |
| UI | React 19, React DOM |
| Routing | React Router DOM |
| Build and development server | Vite |
| Styling | CSS |
| Test framework | Jest, Babel Jest, jsdom |
| UI and interaction testing | React Testing Library, `@testing-library/user-event`, `jest-dom` |
| Static event data | JSON files served from `public/` |
| Hosting | Vercel |

## Application features

### Movies

Browse and search the movie catalog, view movie details, choose seats, and review the booking summary. Movie seat maps identify unavailable seats and allow up to six seats per booking.

### Concerts

Browse concerts, search by artist, concert, or city, and filter by genre, category, and city. Concert details include artist, venue, date, ticket price, and availability, followed by a seat-selection and checkout flow.

### Comedy

Browse and search comedy shows and performers, view show details, select seats, and proceed to a booking summary and checkout.

### Booking and seat selection

The booking journey is:

1. Select an event from Movies, Concerts, or Comedy.
2. Open its event details and choose **Book Tickets**.
3. Select available seats from the event's seat map.
4. Review the event, seat selection, booking fee, and total.
5. Continue to the simulated payment screen.
6. Complete the demo checkout to generate a confirmation and digital ticket.

Booking details are passed between routes in client-side navigation state. The confirmed ticket is saved in browser `localStorage` and displayed on **My Tickets**. This is local browser storage, not a shared or server-backed reservation.

### Simulated payment and digital tickets

Payment options are demo UPI, a fictional card approval code, and cash/pay-at-venue. For a successful test, the UI accepts the fictional UPI ID `demo@upi` or approval code `VIBE-DEMO`; neither is a real payment credential. The application does not contact a payment gateway, charge a card, or transmit payment information. A successful demo checkout creates a confirmation and digital ticket with a booking reference. The ticket's QR-like graphic is decorative and is not a scannable venue credential.

### Authentication and limitations

The login form validates a name and email and stores a demo user in browser `localStorage`. It does not verify a password, call an identity provider, issue a token, or authorize protected server resources. Logout removes the local demo user. My Tickets is intentionally available without login; bookings remain on the same browser until cleared or browser storage is removed.

### Additional routes

- The home page links to Movies, Concerts, Sports, and Comedy & Theatre.
- The Sports route is currently a placeholder, not a functioning event catalog or booking module.
- Unknown routes display a not-found page.
- Route-level loading fallbacks and an error boundary handle lazy page loading and rendering failures.

## Project structure

```text
.
├── public/
│   ├── comedy.json
│   ├── concerts.json
│   ├── movies.json
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/                  # Event and poster imagery
├── src/
│   ├── assets/                  # App assets
│   ├── components/              # Shared cards, navigation, seats, tickets, forms
│   ├── context/                 # Demo authentication context
│   ├── data/                    # Data-related source directory
│   ├── hooks/                   # Reusable hooks, including static JSON loading
│   ├── pages/                   # Home, event, booking, payment, and ticket routes
│   ├── utils/                   # Form validation
│   ├── App.jsx
│   ├── App.css
│   ├── comedy.css
│   ├── index.css
│   ├── main.jsx
│   └── movies.css
├── tests/
│   ├── integration/             # Auth, booking, category, and navigation flows
│   ├── unit/                    # Components, hooks, and utilities
│   ├── __mocks__/
│   ├── setup.js
│   └── smoke.test.jsx
├── backup/                      # Reference snapshots of older implementation files
├── babel.config.cjs
├── eslint.config.js
├── jest.config.cjs
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

Generated `coverage/` and `dist/` folders and installed dependencies are not source directories; they are created by test and build commands.

## Requirements and installation

- Node.js 22.x (22.12 or later is recommended for reproducible local Vite builds).
- npm.

Install the locked dependencies from the repository root:

```bash
npm ci
```

## Local development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The development server supports hot module replacement.

## Available npm commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm test -- --runInBand` | Run Jest unit and integration tests sequentially. |
| `npm run test:watch` | Run Jest in watch mode. |
| `npm run test:coverage -- --runInBand` | Run tests and generate coverage reports under `coverage/`. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create the optimized production bundle in `dist/`. |
| `npm run preview` | Serve the built `dist/` bundle locally. |

## Environment configuration

No environment variables are required by the current application. Event data is loaded from `public/movies.json`, `public/concerts.json`, and `public/comedy.json`; associated static assets are also served from `public/`.

Do not put secrets in Vite `VITE_*` variables: values exposed to frontend code are visible to users. The current demo has no API credentials or backend configuration.

## Production build

Create and locally preview the production build:

```bash
npm run build
npm run preview
```

Vite writes static production files to `dist/`. The deployment rewrite in [vercel.json](./vercel.json) sends client-side routes to `index.html`, allowing direct route navigation and refreshes.

## Vercel deployment

The live project is hosted on Vercel. The recorded deployment uses the Hobby plan and Vercel CLI; automatic Git deployments are disabled. The hosted Node.js runtime is recorded as 26.x, while Node.js 22.x is recommended for reproducible local builds. No Vercel environment variables are required.

Manual redeployment steps and the current deployment settings are in [DEPLOYMENT.md](./DEPLOYMENT.md). No deployment is triggered by the documentation or verification steps in this repository.

## Testing strategy and current metrics

Jest and React Testing Library cover individual UI components, hooks, and form validation as well as integrated navigation, authentication, category, and checkout journeys. Component tests use jsdom and mocked static data; the deployed application is additionally checked through a browser for critical routes and flows.

| Metric | Verified result |
| --- | ---: |
| Test suites | 19 |
| Passing tests | 58 |
| Statement coverage | 86.58% |
| Branch coverage | 70.40% |
| Function coverage | 77.92% |
| Line coverage | 86.35% |
| Lazy-loaded pages | 17 |
| JavaScript chunks | 23 |
| Initial JavaScript payload reduction after code splitting | 20.91% |
| Responsive audit viewport sizes | 9 |
| Responsive route/viewport checks | 171 |
| Recorded Vercel build duration | 12 seconds |

Coverage and test counts are generated by the repository's Jest scripts; build chunks are produced by Vite. The 171 route/viewport checks are a previously completed audit and were not repeated as part of the current deployment smoke check.

## Performance, responsive design, and accessibility

- React Router pages are loaded on demand, with React `Suspense` fallbacks and a route error boundary.
- Shared seat components use `React.memo`; seat selection handlers use `useCallback`.
- Existing `useMemo` usage was audited for current behavior and dependencies; this contribution does not imply authorship of that existing logic or measured rendering-speed gains.
- Responsive layouts and a collapsible navigation menu support narrow and wide layouts. A previous audit exercised nine viewport sizes and 171 route/viewport combinations.
- Semantic headings, labels, landmarks, button names, seat-state announcements, visible keyboard focus, and image alternatives/fallbacks support usability and accessibility.
- Live browser validation exercises responsive layout and selected UI flows; it is not a substitute for assistive-technology testing.

## Member 4 contributions

Member 4 focused on test quality, route performance, and cross-device readiness:

- Configured Jest and React Testing Library, including the project test environment and shared setup.
- Added and maintained unit tests for shared components, hooks, and form validation.
- Added and maintained integration and UI tests for navigation, authentication, event categories, and booking/checkout flows.
- Set up route-based lazy loading, React `Suspense` loading fallbacks, route error boundaries, and page-level code splitting.
- Applied `React.memo` and `useCallback` to appropriate seat components and selection callbacks.
- Audited existing `useMemo` implementations; this audit does not claim authorship of those implementations.
- Performed responsive layout and cross-device checks, including a prior audit across nine viewport sizes and 171 route/viewport checks.
- Made accessibility improvements to semantic structure, accessible names and form labels, seat state, keyboard focus, and navigation controls.
- Added image fallback handling for event, poster, and digital-ticket imagery.
- Documented environment configuration; the current frontend has no required environment variables.
- Configured and verified the Vercel deployment workflow and SPA route rewrites. The recorded project uses manual Vercel CLI deployments.

The currently verified Jest results are 19 passing suites and 58 passing tests, with 86.58% statement, 70.40% branch, 77.92% function, and 86.35% line coverage. The production build emitted 23 JavaScript chunks. The recorded initial JavaScript payload reduction is 20.91%. These figures describe test coverage and bundle output; no rendering-speed improvement is claimed.

## Known limitations

- There is no backend, database, real authentication, payment processing, or server-side booking persistence.
- Bookings and the demo login are stored only in the current browser's `localStorage`. Route navigation state is not a durable reservation.
- Seat availability is static demonstration data and is not reserved across users or devices.
- The ticket graphic includes a decorative QR-style placeholder, not a validated barcode.
- Sports is a placeholder route. The operational event modules are Movies, Concerts, and Comedy.
- Live browser checks at 375px and 1440px CSS viewport widths found no horizontal overflow. The integrated browser uses a 1.25 device-pixel ratio, so its Playwright viewport input was scaled to reach those CSS widths. See the live verification evidence in [runtime-validation-report.md](./runtime-validation-report.md).

## Future enhancements

- Add a secure backend and database for accounts, bookings, and real-time seat availability.
- Integrate a compliant payment provider through a trusted server-side flow.
- Add verified authentication and server-side authorization.
- Replace the decorative ticket marker with a real, verifiable ticket credential.
- Implement the Sports module and broaden live end-to-end coverage across all categories.
- Add automated accessibility checks and assistive-technology validation.
