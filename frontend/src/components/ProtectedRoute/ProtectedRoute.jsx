import { Navigate, Outlet, useLocation } from 'react-router-dom'

function ProtectedRoute({ token }) {
  const location = useLocation()

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }

  return <Outlet />
}

export default ProtectedRoute
