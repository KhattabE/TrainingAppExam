import { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import styles from './Navbar.module.css'

function Navbar({ appName, token, onLogout }) {
  const { theme, toggleTheme } = useContext(ThemeContext)
  let themeButtonText = 'Lyst tema'

  if (theme === 'light') {
    themeButtonText = 'Mørkt tema'
  }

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
    <header className={styles.siteHeader}>
      <div className={styles.headerContent}>
        <Link className={styles.brand} to={home} aria-label="TrainingApp forside">
          <span className={styles.brandMark} aria-hidden="true">T</span>
          {appName}
        </Link>

        <nav aria-label="Konto">
          {navigation}
          <button type="button" onClick={toggleTheme}>{themeButtonText}</button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
