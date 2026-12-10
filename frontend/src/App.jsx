import { useCallback, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import styles from './App.module.css'
import Navbar from './components/Navbar/Navbar'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Profile from './components/Profile/Profile'
import EditProfile from './components/EditProfile/EditProfile'
import WorkoutProgram from './components/WorkoutProgram/WorkoutProgram'
import AiCoach from './components/AiCoach/AiCoach'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import ProfileLayout from './components/ProfileLayout/ProfileLayout'
import Exercise from './components/Exercise/Exercise'
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary'
import NotFound from './components/NotFound/NotFound'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [sessionMessage, setSessionMessage] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  function handleLogin(newToken) {
    if (typeof newToken !== 'string' || newToken.trim() === '') {
      throw new Error('Serveren returnerede ikke et login-token.')
    }

    localStorage.setItem('token', newToken)
    setToken(newToken)
    setSessionMessage('')

    let destination = '/profile'
    const from = location.state?.from

    if (typeof from === 'string' && (from === '/profile' || from.startsWith('/profile/'))) {
      destination = from
    }

    navigate(destination, { replace: true })
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
    setSessionMessage('')
    navigate('/login', { replace: true })
  }

  const handleSessionExpired = useCallback(() => {
    if (localStorage.getItem('token') !== token) {
      return
    }

    localStorage.removeItem('token')
    setToken(null)
    setSessionMessage('Dit login er udløbet eller ugyldigt. Log ind igen.')
    navigate('/login', { replace: true })
  }, [navigate, token])

  let home = '/login'

  if (token) {
    home = '/profile'
  }

  return (
    <>
      <Navbar appName="TrainingApp" token={token} onLogout={handleLogout} />

      <main className={styles.account}>
        <ErrorBoundary resetKey={location.pathname}>
          <Routes>
            <Route path="/" element={<Navigate to={home} replace />} />
            <Route path="/login" element={<Login onLogin={handleLogin} sessionMessage={sessionMessage} />} />
            <Route path="/register" element={<Register onRegister={handleLogin} />} />
            <Route element={<ProtectedRoute token={token} />}>
              <Route path="/profile" element={<ProfileLayout key={token} token={token} onSessionExpired={handleSessionExpired} />}>
                <Route index element={<Profile />} />
                <Route path="edit" element={<EditProfile />} />
                <Route path="workout" element={<WorkoutProgram />} />
                <Route path="workout/:exerciseId" element={<Exercise />} />
                <Route path="coach" element={<AiCoach />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound home={home} />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </>
  )
}

export default App
