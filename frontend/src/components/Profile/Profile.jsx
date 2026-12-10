import { Link, useOutletContext } from 'react-router-dom'
import styles from './Profile.module.css'

function Profile() {
  const { user } = useOutletContext()

  return (
    <section className={styles.profilePanel}>
      <h1>Min profil</h1>

      <div className={styles.details}>
        <p>Navn: {user.name}</p>
        <p>E-mail: {user.email}</p>
        <p>Alder: {user.age}</p>
        <p>Højde: {user.height} cm</p>
        <p>Vægt: {user.weight} kg</p>
        <p>Erfaringsniveau: {user.experienceLevel}</p>
        <p>Træningsdage om ugen: {user.trainingDaysPerWeek}</p>
        <p>Træningsmål: {user.goal}</p>

      </div>

      <Link to="/profile/edit">Rediger profil</Link>
    </section>
  )
}

export default Profile
