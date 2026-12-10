import { useEffect, useState } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import ErrorBanner from '../ErrorBanner/ErrorBanner'
import styles from './WorkoutProgram.module.css'

function WorkoutProgram() {
  const { user, setUser, token, onSessionExpired } = useOutletContext()
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const [program, setProgram] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!user.workoutProgramId) {
      return
    }

    const controller = new AbortController()

    async function getWorkoutProgram() {
      setLoading(true)

      try {
        const data = await apiRequest(`/api/users/${user.id}/workout-program`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        }, onSessionExpired)

        setProgram(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setMessage(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    getWorkoutProgram()
    return () => controller.abort()
  }, [user.id, token, user.workoutProgramId, onSessionExpired])

  async function generateWorkoutProgram() {
    setLoading(true)
    setMessage('')

    try {
      const data = await apiRequest(`/api/users/${user.id}/workout-program`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }, onSessionExpired)

      setProgram(data)
      setUser(currentUser => ({ ...currentUser, workoutProgramId: data.id }))
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSearch(event) {
    const params = new URLSearchParams(searchParams)

    if (event.target.value) {
      params.set('search', event.target.value)
    } else {
      params.delete('search')
    }

    setSearchParams(params, { replace: true })
  }

  let buttonText = 'Generér workout program'
  let exercises = []

  if (program) {
    buttonText = 'Generér nyt workout program'
    exercises = program.exercises.filter(exercise => exercise.name.toLowerCase().includes(search.toLowerCase()))
  }

  if (loading) {
    buttonText = 'Indlæser...'
  }

  return (
    <section className={styles.workoutPanel}>
      <h2>Workout program</h2>

      <button
        type="button"
        onClick={generateWorkoutProgram}
        disabled={loading}
      >
        {buttonText}
      </button>

      <ErrorBanner message={message} />

      {program && (
        <div className={styles.workoutProgram}>
          <h3>{program.name}</h3>

          <p>{program.description}</p>

          <p>Træningsdage om ugen: {program.trainingDaysPerWeek}</p>

          <h3>Exercises</h3>

          <label className={styles.field}>
            Søg i øvelser
            <input type="search" value={search} onChange={handleSearch} />
          </label>

          {exercises.length === 0 && <p>Ingen øvelser matcher søgningen.</p>}

          <div className={styles.exercises}>
            {exercises.map((exercise) => (
              <div className={styles.exerciseCard} key={exercise.id}>
                <h4><Link to={{ pathname: String(exercise.id), search: searchParams.toString() }}>{exercise.name}</Link></h4>
                <p>Muskelgruppe: {exercise.muscleGroup}</p>
                <p>Sets: {exercise.sets}</p>
                <p>Reps: {exercise.reps}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default WorkoutProgram
