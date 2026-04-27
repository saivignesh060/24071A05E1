import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ activeUser, allowedRole, loginPath }) {
  if (!activeUser) {
    return <Navigate replace to={loginPath} />
  }

  if (activeUser.role !== allowedRole) {
    return (
      <Navigate
        replace
        to={
          activeUser.role === 'management'
            ? '/management/dashboard'
            : '/patient/dashboard'
        }
      />
    )
  }

  return <Outlet />
}

export default ProtectedRoute
