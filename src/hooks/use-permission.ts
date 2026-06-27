import type { Permission } from '@/config/permission.config'
import { ensureDemoSession } from '@/lib/auth'

export function usePermission() {
  const session = ensureDemoSession()

  function can(permission?: Permission) {
    if (!permission) return true
    return session.user.permissions.includes(permission)
  }

  function canAny(required: Permission[] = []) {
    if (required.length === 0) return true
    return required.some((permission) => can(permission))
  }

  return { user: session.user, can, canAny }
}
