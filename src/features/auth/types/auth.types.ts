import type { Permission, Role } from '@/config/permission.config'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: Role
  permissions: Permission[]
  avatarUrl?: string
}

export type AuthSession = {
  token: string
  user: AuthUser
}
