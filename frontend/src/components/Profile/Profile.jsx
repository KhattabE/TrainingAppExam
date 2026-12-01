import { Link, useOutletContext } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const { user } = useOutletContext()

  return (
    <section className="profile-panel">
      <h1>Min profil</h1>

      <p>Navn: {user.name}</p>
      <p>E-mail: {user.email}</p>
      <p>Alder: {user.age}</p>
      <p>Højde: {user.height} cm</p>
      <p>Vægt: {user.weight} kg</p>
      <p>Erfaringsniveau: {user.experienceLevel}</p>
      <p>Træningsdage om ugen: {user.trainingDaysPerWeek}</p>
      <p>Træningsmål: {user.goal}</p>

      <Link to="/profile/edit">Rediger profil</Link>
    </section>
  )
}

export default Profile
