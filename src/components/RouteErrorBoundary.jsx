import { Component } from 'react'

class RouteErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Unable to load the requested page.', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="route-error" role="alert">
          <h1>We couldn&apos;t load this page.</h1>
          <p>Please check your connection and reload to try again.</p>
          <button className="primary-btn" type="button" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </section>
      )
    }

    return this.props.children
  }
}

export default RouteErrorBoundary
