export const permissions = {
  dashboardView: 'dashboard:view',
  usersView: 'users:view',
  usersCreate: 'users:create',
  usersUpdate: 'users:update',
  usersDelete: 'users:delete',
} as const

export type Permission = (typeof permissions)[keyof typeof permissions]

export const rolePermissions = {
  admin: Object.values(permissions),
  manager: [permissions.dashboardView, permissions.usersView, permissions.usersUpdate],
  viewer: [permissions.dashboardView, permissions.usersView],
} satisfies Record<string, Permission[]>

export type Role = keyof typeof rolePermissions
