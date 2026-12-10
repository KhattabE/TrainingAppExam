import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { apiRequest } from '../../services/api'
import ErrorBanner from '../ErrorBanner/ErrorBanner'
import styles from './ProfileLayout.module.css'

function ProfileLayout({ token, onSessionExpired }) {
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function getCurrentUser() {
      try {
        const data = await apiRequest('/api/users/me', {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        }, onSessionExpired)

        setUser(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setMessage(error.message)
        }
      }
    }

    getCurrentUser()
    return () => controller.abort()
  }, [token, onSessionExpired])

  if (message) {
    return <ErrorBanner message={message} />
  }

  if (!user) {
    return <p>Henter profil...</p>
  }

  return (
    <>
      <nav className={styles.profileNavigation} aria-label="Profilmenu">
        <NavLink to="/profile" end>Profil</NavLink>
        <NavLink to="/profile/edit">Rediger</NavLink>
        <NavLink to="/profile/workout">Træningsprogram</NavLink>
        <NavLink to="/profile/coach">Coach</NavLink>
      </nav>
      <Outlet context={{ user, setUser, token, onSessionExpired }} />
    </>
  )
}

export default ProfileLayout
