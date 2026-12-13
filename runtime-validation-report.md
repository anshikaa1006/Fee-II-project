# Runtime Validation Report

**Generated:** 2026-12-13
**Target:** VIBE Event and Ticket Booking System
**Branch:** `member4-testing-optimization`
**Live target:** [https://vibe-pe-iii.vercel.app](https://vibe-pe-iii.vercel.app)

## Summary

| Check | Result | Evidence |
| --- | --- | --- |
| Jest tests | PASS | 19 suites and 58 tests passed; exit code 0. |
| Jest coverage | PASS | Statements 86.58%, branches 70.40%, functions 77.92%, lines 86.35%; 19 suites and 58 tests passed. |
| ESLint | PASS | `npm run lint`; exit code 0. |
| Production build | PASS | `npm run build`; exit code 0. Vite emitted 23 JavaScript chunks. |
| Live route checks | PASS | Home, category listings, event details, seat routes, booking/payment/confirmation states, My Tickets, and Login returned HTTP 200 and rendered route content. |
| Live booking check | PASS | Movie details → seat selection → booking summary → simulated UPI payment with `demo@upi` → confirmation → digital ticket → My Tickets. Booking ID appeared on confirmation and in My Tickets. Ticket storage was cleared after validation. |
| Authentication check | PASS | Demo login with fictional test values updated the navigation; logout cleared the demo login state. |
| Static JSON | PASS | `/movies.json` (6 items), `/concerts.json` (6 items), and `/comedy.json` (3 items) returned HTTP 200 and JSON content types. |
| Nested-route refresh | PASS | Direct `/concerts/1` navigation and browser refresh returned HTTP 200 and rendered the concert details. |
| Responsive check | PASS | At 375px and 1440px CSS viewport widths, the Movies page had no horizontal overflow. The responsive navigation toggle was visible at the narrow width and hidden at the desktop width. |
| Browser console | PASS | No browser console errors or uncaught page errors were observed during the checked routes and flow. |

No hosted deployment or redeployment was performed as part of this verification.

## Live route coverage

The following paths were opened directly and rendered successfully:

`/`, `/movies`, `/concerts`, `/comedy`, `/movie/avengers-endgame`, `/concerts/1`, `/comedy/c1`, `/movie-seats/avengers-endgame`, `/seats/1`, `/comedy-seats/c1`, `/booking-summary`, `/payment`, `/confirmation`, `/my-tickets`, and `/login`.

The booking/payment/confirmation routes opened without navigation state displayed the expected empty-booking fallback. A separate complete movie booking journey passed using fictional UPI demo data. Event details and seat-selection pages for all three event categories were opened; full payment journeys were not repeated for Concerts and Comedy.

Static resource checks confirmed successful JSON delivery and array shapes for the three event catalogs. The one full booking generated and displayed a confirmed ticket with a booking reference on both confirmation and My Tickets.

## Responsive verification

The integrated browser runs at device-pixel ratio 1.25. Viewport sizing was adjusted to evaluate the requested CSS widths rather than assuming the tool's input width equals CSS `innerWidth`:

| CSS viewport | Page | Document width | Horizontal overflow | Navigation |
| ---: | --- | ---: | --- | --- |
| 375px | Movies | 366px | No | Collapsible menu visible |
| 1440px | Movies | 1430px | No | Desktop navigation visible |

The prior 171 route/viewport audit was not repeated. These are targeted live checks, not a replacement for that broader audit.

## Test evidence

Commands were run in the requested order:

```text
npm test -- --runInBand
  Test Suites: 19 passed, 19 total
  Tests:       58 passed, 58 total
  Exit code:   0

npm run test:coverage -- --runInBand
  Test Suites: 19 passed, 19 total
  Tests:       58 passed, 58 total
  Statements:  86.58%
  Branches:    70.40%
  Functions:   77.92%
  Lines:       86.35%
  Exit code:   0

npm run lint
  Exit code: 0

npm run build
  Exit code: 0
  Vite JavaScript chunks: 23
```

The prior verified performance figures retained in the README include a 20.91% initial JavaScript payload reduction, nine audited responsive viewport sizes, 171 route/viewport checks, and a 12-second Vercel build duration. Those prior audits and deployment timing were not repeated here; the local Vite build for this report completed in 1.25 seconds.

## Intermittent failures and untested areas

- No intermittent Jest checkout or lazy-route test failures occurred; both requested Jest runs passed all suites and tests.
- One isolated browser `page.goto('/my-tickets')` attempt was aborted with `ERR_ABORTED` while two browser scripts were operating on the same tab in parallel. The route subsequently passed direct-route coverage and the complete checkout-to-My-Tickets flow. This was an overlapping browser-tool navigation, not a reproduced application failure.
- Real payment, backend persistence, cross-device booking consistency, and production authentication are not implemented and were not tested.
- Card approval-code and cash-at-venue options were not exercised in the live browser session; the UPI demo path was.
- Cross-browser, assistive-technology, and all 171 route/viewport checks were not repeated in this pass.

## Deployment facts

The deployment is recorded as Vercel Hobby project `vibe-pe-iii`, status Ready, with Vercel CLI deployment and automatic Git deployment disabled. The hosted Node.js version is 26.x; Node.js 22.x is recommended for reproducible local builds. No environment variables are required. The current SPA rewrite configuration is in [vercel.json](./vercel.json). The deployment was not changed or redeployed.
