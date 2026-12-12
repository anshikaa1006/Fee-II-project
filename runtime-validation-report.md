# Runtime Validation Report

**Generated:** 2026-12-12  
**Target:** `C:\Users\anshi\OneDrive\Desktop\VIBE-PE-III`  
**Branch:** `member4-testing-optimization`

## Summary

| Step | Status | Exit Code | Details |
|---|---|---:|---|
| Startup | PASS | 0 | `npm run dev -- --host 127.0.0.1`; local route returned HTTP 200. Server was stopped after verification. |
| Jest integration and unit tests | PASS | 0 | 16 suites, 50 tests; all passed. |
| ESLint | PASS | 0 | `npm run lint`; no errors or warnings. |
| Production build | PASS | 0 | `npm run build`; Vite build succeeded. |
| Browser UI check | PASS | 0 | Integrated Playwright browser completed movie search → details → seat selection → booking summary; total displayed ₹350. |

**Coverage:** 85.36% statements, 70.05% branches, 74.75% functions, 85.41% lines.

## Test Scope

- Movie, concert, and comedy listing/detail/seat/summary journeys.
- Empty, loading, error, and retry states for the three event listings.
- Login validation, successful authentication state updates, logout, and localStorage persistence.
- Simulated UPI/card validation, confirmation, ticket persistence, My Tickets, and clearing tickets.
- Navbar, footer links, mobile-menu state, and not-found navigation.

Fixture fetches are mocked in Jest; no real payment or external data requests are made. The project has no backend or database, so a Docker infrastructure tier does not apply.

The browser check was a direct UI smoke journey, not a persistent Playwright test suite. Other covered journeys run in the repository's Jest/React Testing Library integration suite.

## Issues Found

No application defects identified during these flows. Protected routes are not implemented; My Tickets is intentionally reachable as a guest.

## Verdict

```yaml
environment:
  docker: UNAVAILABLE — Docker CLI is not installed; no backend infrastructure is used
  node: AVAILABLE — v24.13.0
  playwright: AVAILABLE — integrated browser used for a local UI smoke journey
  infra-tier: NOT_APPLICABLE — frontend uses static JSON assets
  browser-tier: PARTIAL — browser smoke completed; persistent browser suite not configured
startup: PASS — npm run dev -- --host 127.0.0.1, HTTP 200 readiness
integration: PASS — exit_code: 0, passed: 50, failed: 0, skipped: 0, 16 suites
e2e: PARTIAL — exit_code: 0, movie listing-to-summary flow; other journeys covered by Jest/RTL
overall: PASS — requested Phase 3 integration/UI flows are covered and verified
```
