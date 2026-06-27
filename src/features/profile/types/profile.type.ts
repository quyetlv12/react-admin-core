import type { Role } from '@/config/permission.config'

export type Profile = {
  id: string
  fullName: string
  email: string
  phone?: string
  role: Role
  department?: string
  bio?: string
  avatarUrl?: string
  lastPasswordChangeAt?: string
  activeSessions: number
}

export type UpdateProfilePayload = {
  fullName: string
  phone?: string
  department?: string
  bio?: string
}

export type ChangePasswordPayload = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export type UploadAvatarPayload = {
  file: File
}
