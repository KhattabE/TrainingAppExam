import { Component } from 'react'
import styles from './ErrorBoundary.module.css'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidUpdate(previousProps) {
    if (this.state.hasError && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className={styles.panel} role="alert">
          <h1>Der opstod en fejl</h1>
          <p>Siden kunne ikke vises. Prøv at genindlæse den.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Genindlæs siden
          </button>
        </section>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
