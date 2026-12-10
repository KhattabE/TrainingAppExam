import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import ErrorBanner from '../ErrorBanner/ErrorBanner'
import styles from './Exercise.module.css'

function Exercise() {
  const { exerciseId } = useParams()
  const [searchParams] = useSearchParams()
  const [exercise, setExercise] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function getExercise() {
      setExercise(null)
      setMessage('')

      try {
        const data = await apiRequest(`/api/exercises/${encodeURIComponent(exerciseId)}`, {
          signal: controller.signal,
        })

        setExercise(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setMessage(error.message)
        }
      }
    }

    getExercise()
    return () => controller.abort()
  }, [exerciseId])

  return (
    <section className={styles.profilePanel}>
      <Link to={{ pathname: '/profile/workout', search: searchParams.toString() }}>Til træningsprogrammet</Link>
      <ErrorBanner message={message} />
      {!exercise && !message && <p>Henter øvelse...</p>}
      {exercise && (
        <>
          <h1>{exercise.name}</h1>
          <p>Muskelgruppe: {exercise.muscleGroup}</p>
          <p>Sets: {exercise.sets}</p>
          <p>Reps: {exercise.reps}</p>
        </>
      )}
    </section>
  )
}

export default Exercise
