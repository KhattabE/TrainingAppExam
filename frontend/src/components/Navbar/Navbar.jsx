import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar({ appName, token, onLogout }) {
  let home = '/login'
  let navigation = (
    <>
      <NavLink to="/login">Log ind</NavLink>
      <NavLink to="/register">Opret konto</NavLink>
    </>
  )

  if (token) {
    home = '/profile'
    navigation = (
      <>
        <NavLink to="/profile">Min profil</NavLink>
        <button type="button" onClick={onLogout}>Log ud</button>
      </>
    )
  }

  return (
    <header className="site-header">
      <div className="header-content">
        <Link className="brand" to={home} aria-label="TrainingApp forside">
          <span className="brand-mark" aria-hidden="true">T</span>
          {appName}
        </Link>

        <nav aria-label="Konto">
          {navigation}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
