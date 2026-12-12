import { Suspense } from 'react'
import RouteLoadingFallback from './RouteLoadingFallback'

function RouteSuspense({ children }) {
  return <Suspense fallback={<RouteLoadingFallback />}>{children}</Suspense>
}

export default RouteSuspense
