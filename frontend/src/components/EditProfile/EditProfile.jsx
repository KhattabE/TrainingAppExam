import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import ErrorBanner from '../ErrorBanner/ErrorBanner'
import styles from './EditProfile.module.css'

function EditProfile() {
  const { user, setUser, token, onSessionExpired } = useOutletContext()
  const navigate = useNavigate()
  const [name, setName] = useState(user.name)
  const [age, setAge] = useState(user.age)
  const [height, setHeight] = useState(user.height)
  const [weight, setWeight] = useState(user.weight)
  const [experienceLevel, setExperienceLevel] = useState(user.experienceLevel)
  const [trainingDaysPerWeek, setTrainingDaysPerWeek] = useState(
    user.trainingDaysPerWeek,
  )
  const [goal, setGoal] = useState(user.goal)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      const updatedUser = await apiRequest('/api/users/me', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          age: Number(age),
          height: Number(height),
          weight: Number(weight),
          experienceLevel,
          trainingDaysPerWeek: Number(trainingDaysPerWeek),
          goal,
        }),
      }, onSessionExpired)

      setUser(updatedUser)
      navigate('/profile', { replace: true })
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className={styles.editProfile}>
      <h2>Rediger profil</h2>

      <form onSubmit={handleSubmit}>
        <label className={styles.editField}>
          Navn
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label className={styles.editField}>
          Alder
          <input
            type="number"
            min="1"
            value={age}
            onChange={(event) => setAge(event.target.value)}
            required
          />
        </label>

        <label className={styles.editField}>
          Højde
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={height}
            onChange={(event) => setHeight(event.target.value)}
            required
          />
        </label>

        <label className={styles.editField}>
          Vægt
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            required
          />
        </label>

        <label className={styles.editField}>
          Erfaringsniveau
          <select
            value={experienceLevel}
            onChange={(event) => setExperienceLevel(event.target.value)}
            required
          >
            <option value="BEGINNER">Begynder</option>
            <option value="INTERMEDIATE">Let øvet</option>
            <option value="ADVANCED">Øvet</option>
          </select>
        </label>

        <label className={styles.editField}>
          Træningsdage om ugen
          <input
            type="number"
            min="1"
            max="7"
            value={trainingDaysPerWeek}
            onChange={(event) =>
              setTrainingDaysPerWeek(event.target.value)
            }
            required
          />
        </label>

        <label className={styles.editField}>
          Træningsmål
          <select
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            required
          >
            <option value="MUSCLE_GAIN">Muskelmasse</option>
            <option value="STRENGTH">Styrke</option>
            <option value="WEIGHT_LOSS">Vægttab</option>
            <option value="GENERAL_FITNESS">Generel form</option>
          </select>
        </label>

        <button type="submit" disabled={loading}>Gem ændringer</button>

        <button type="button" onClick={() => navigate('/profile')}>
          Annuller
        </button>

        <ErrorBanner message={message} />
      </form>
    </section>
  )
}

export default EditProfile
