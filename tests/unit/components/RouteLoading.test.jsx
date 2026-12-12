import { lazy } from 'react'
import { act, render, screen } from '@testing-library/react'
import RouteErrorBoundary from '../../../src/components/RouteErrorBoundary'
import RouteSuspense from '../../../src/components/RouteSuspense'

describe('lazy route loading', () => {
  test('shows an accessible loading status until a lazy route resolves', async () => {
    let resolveRoute
    const LazyRoute = lazy(
      () =>
        new Promise((resolve) => {
          resolveRoute = resolve
        }),
    )

    render(
      <RouteSuspense>
        <LazyRoute />
      </RouteSuspense>,
    )

    expect(screen.getByRole('status')).toHaveTextContent('Loading page...')

    await act(async () => {
      resolveRoute({
        default: function LoadedRoute() {
          return <h1>Lazy route loaded</h1>
        },
      })
    })

    expect(await screen.findByRole('heading', { name: 'Lazy route loaded' })).toBeInTheDocument()
  })

  test('reports lazy import failures and offers a reload action', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {})
    const FailedRoute = lazy(() => Promise.reject(new Error('Route module failed')))

    render(
      <RouteErrorBoundary>
        <RouteSuspense>
          <FailedRoute />
        </RouteSuspense>
      </RouteErrorBoundary>,
    )

    expect(await screen.findByRole('alert')).toHaveTextContent("We couldn't load this page.")
    expect(screen.getByRole('button', { name: 'Reload page' })).toBeInTheDocument()
    consoleError.mockRestore()
  })
})
