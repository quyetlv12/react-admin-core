import { Navigate } from 'react-router-dom'
import { LoginForm } from '../components/login-form'
import { getSession } from '@/lib/auth'

export function LoginPage() {
  if (getSession()) return <Navigate to="/" replace />
  return <LoginForm />
}
