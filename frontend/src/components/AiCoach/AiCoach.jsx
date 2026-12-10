import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import ErrorBanner from '../ErrorBanner/ErrorBanner'
import styles from './AiCoach.module.css'

function AiCoach() {
  const { token, onSessionExpired } = useOutletContext()
  const [prompt, setPrompt] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setMessage('')
    setAnswer('')

    try {
      const data = await apiRequest('/api/coach', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      }, onSessionExpired)

      setAnswer(data.answer)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  let buttonText = 'Spørg AI Coach'

  if (loading) {
    buttonText = 'Henter svar...'
  }

  return (
    <section className={styles.coachPanel}>
      <h2>AI Coach</h2>

      <form onSubmit={handleSubmit}>
        <label className={styles.coachField}>
          Spørg din coach
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Fx: Hvor lang pause skal jeg tage mellem tunge sæt?"
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {buttonText}
        </button>
      </form>

      <ErrorBanner message={message} />

      {answer && (
        <div className={styles.coachAnswer}>
          <h3>Svar</h3>
          <p>{answer}</p>
        </div>
      )}
    </section>
  )
}

export default AiCoach
