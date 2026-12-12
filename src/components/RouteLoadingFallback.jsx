function RouteLoadingFallback() {
  return (
    <div className="route-loading" role="status" aria-live="polite" aria-busy="true">
      <span className="route-loading-indicator" aria-hidden="true" />
      <span>Loading page...</span>
    </div>
  )
}

export default RouteLoadingFallback
