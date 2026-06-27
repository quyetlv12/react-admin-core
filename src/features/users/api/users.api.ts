import { nanoid } from 'nanoid'
import type { PaginatedUsers, User, UserListParams } from '../types/user.types'
import type { UserFormValues } from '../schemas/user.schema'

let users: User[] = [
  {
    id: 'usr-001',
    name: 'Avery Stone',
    email: 'avery@admincore.dev',
    role: 'admin',
    status: 'active',
    department: 'Platform',
    createdAt: '2026-01-12',
    lastActiveAt: '2026-06-25',
    avatarUrl: 'https://picsum.photos/seed/avery-admin/120/120',
    notes: 'Owns tenant operations and escalation policy.',
  },
  {
    id: 'usr-002',
    name: 'Mina Park',
    email: 'mina@admincore.dev',
    role: 'manager',
    status: 'active',
    department: 'Revenue',
    createdAt: '2026-02-03',
    lastActiveAt: '2026-06-23',
    avatarUrl: 'https://picsum.photos/seed/mina-admin/120/120',
  },
  {
    id: 'usr-003',
    name: 'Noah Reed',
    email: 'noah@admincore.dev',
    role: 'viewer',
    status: 'invited',
    department: 'Support',
    createdAt: '2026-03-18',
    lastActiveAt: '2026-06-18',
    avatarUrl: 'https://picsum.photos/seed/noah-admin/120/120',
  },
  {
    id: 'usr-004',
    name: 'Linh Tran',
    email: 'linh@admincore.dev',
    role: 'manager',
    status: 'suspended',
    department: 'Finance',
    createdAt: '2026-04-08',
    lastActiveAt: '2026-05-30',
    avatarUrl: 'https://picsum.photos/seed/linh-admin/120/120',
  },
]

function wait(ms = 300) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

function toUser(values: UserFormValues, id: string = nanoid()): User {
  return {
    id,
    name: values.name,
    email: values.email,
    role: values.role,
    status: values.status,
    department: values.department,
    createdAt: new Date().toISOString().slice(0, 10),
    lastActiveAt: values.lastActiveAt,
    avatarUrl: `https://picsum.photos/seed/${encodeURIComponent(values.email)}/120/120`,
    notes: values.notes,
  }
}

function getSortableValue(user: User, sortBy: string) {
  const value = user[sortBy as keyof User]
  return typeof value === 'string' ? value.toLowerCase() : String(value ?? '')
}

export const usersApi = {
  async list(params: UserListParams): Promise<PaginatedUsers> {
    await wait()
    const search = params.search?.trim().toLowerCase()
    const filtered = users.filter((user) => {
      const matchesSearch = !search || [user.name, user.email, user.department, user.role].some((value) => value.toLowerCase().includes(search))
      const matchesStatus = !params.status || params.status === 'all' || user.status === params.status
      return matchesSearch && matchesStatus
    })
    const sorted = params.sortBy
      ? [...filtered].sort((left, right) => {
        const leftValue = getSortableValue(left, params.sortBy ?? '')
        const rightValue = getSortableValue(right, params.sortBy ?? '')
        const direction = params.sortOrder === 'desc' ? -1 : 1
        return leftValue.localeCompare(rightValue) * direction
      })
      : filtered
    const start = (params.page - 1) * params.limit
    return {
      data: sorted.slice(start, start + params.limit),
      total: filtered.length,
    }
  },
  async detail(id: string) {
    await wait(180)
    const user = users.find((item) => item.id === id)
    if (!user) throw new Error('User not found')
    return user
  },
  async create(values: UserFormValues) {
    await wait()
    const user = toUser(values)
    users = [user, ...users]
    return user
  },
  async update(id: string, values: UserFormValues) {
    await wait()
    const existing = users.find((user) => user.id === id)
    if (!existing) throw new Error('User not found')
    const updated = { ...toUser(values, id), createdAt: existing.createdAt, avatarUrl: existing.avatarUrl }
    users = users.map((user) => (user.id === id ? updated : user))
    return updated
  },
  async delete(id: string) {
    await wait()
    users = users.filter((user) => user.id !== id)
    return { id }
  },
}
