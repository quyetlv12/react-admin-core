import { appConfig } from '@/config/app.config'
import { rolePermissions } from '@/config/permission.config'
import type { AuthSession } from '@/features/auth/types/auth.types'
import { storage } from './storage'

const defaultSession: AuthSession = {
  token: 'mock-admin-token',
  user: {
    id: 'u-admin',
    name: 'Core Admin',
    email: 'admin@example.com',
    role: 'admin',
    permissions: rolePermissions.admin,
    avatarUrl: 'https://picsum.photos/seed/admin-portrait/160/160',
  },
}

export function getSession() {
  return storage.get<AuthSession>(appConfig.storageKeys.session)
}

export function setSession(session: AuthSession) {
  storage.set(appConfig.storageKeys.session, session)
  storage.set(appConfig.storageKeys.accessToken, session.token)
}

export function clearSession() {
  storage.remove(appConfig.storageKeys.session)
  storage.remove(appConfig.storageKeys.accessToken)
}

export function ensureDemoSession() {
  const session = getSession()
  if (session) return session
  setSession(defaultSession)
  return defaultSession
}

export function getAccessToken() {
  return storage.get<string>(appConfig.storageKeys.accessToken)
}
