import styles from './ErrorBanner.module.css'

function ErrorBanner({ message }) {
  if (!message) {
    return null
  }

  return <p className={styles.banner} role="alert">{message}</p>
}

export default ErrorBanner
