import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import ErrorBanner from '../ErrorBanner/ErrorBanner'
import styles from './Login.module.css'

function Login({ onLogin, sessionMessage }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const location = useLocation()

  let visibleMessage = message

  if (!visibleMessage) {
    visibleMessage = sessionMessage
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      onLogin(data.token)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className={styles.accountPanel}
      id="log-ind"
      aria-labelledby="logintitel"
    >
      <h1 id="logintitel">Log ind</h1>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <label className={styles.field}>
            E-mail
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className={styles.field}>
            Adgangskode
            <input
              type="password"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <button className={styles.submitButton} type="submit" disabled={loading}>
            Log ind
          </button>

          {loading && <p>Logger ind...</p>}
          <ErrorBanner message={visibleMessage} />
        </fieldset>
      </form>
      <p><Link to="/register" state={{ from: location.state?.from }}>Opret konto</Link></p>
    </section>
  )
}

export default Login
