import type { Role } from '@/config/permission.config'

export type UserStatus = 'active' | 'invited' | 'suspended'

export type User = {
  id: string
  name: string
  email: string
  role: Role
  status: UserStatus
  department: string
  createdAt: string
  lastActiveAt: string
  avatarUrl?: string
  notes?: string
}

export type UserListParams = {
  search?: string
  status?: UserStatus | 'all'
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export type PaginatedUsers = {
  data: User[]
  total: number
}
