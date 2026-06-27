import { Navigate, Outlet } from 'react-router-dom'
import type { Permission } from '@/config/permission.config'
import { getSession } from '@/lib/auth'

export function ProtectedRoute({ permissions = [] }: { permissions?: Permission[] }) {
  const session = getSession()

  if (!session) {
    return <Navigate to="/login" replace />
  }

  const allowed = permissions.length === 0 || permissions.some((permission) => session.user.permissions.includes(permission))
  if (!allowed) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
