import { rolePermissions } from '@/config/permission.config'
import type { AuthSession } from '@/features/auth/types/auth.types'
import type { LoginFormValues } from '../schemas/login.schema'

function wait(ms = 350) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export const authApi = {
  async login(values: LoginFormValues): Promise<AuthSession> {
    await wait()
    return {
      token: 'mock-admin-token',
      user: {
        id: 'u-admin',
        name: values.email.split('@')[0] || 'Admin',
        email: values.email,
        role: 'admin',
        permissions: rolePermissions.admin,
        avatarUrl: 'https://picsum.photos/seed/admin-user/160/160',
      },
    }
  },
}
