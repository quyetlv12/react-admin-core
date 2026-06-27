import { rolePermissions } from '@/config/permission.config'
import { ensureDemoSession, setSession } from '@/lib/auth'
import type { ChangePasswordPayload, Profile, UpdateProfilePayload, UploadAvatarPayload } from '../types/profile.type'

let profile: Profile = {
  id: 'u-admin',
  fullName: 'Core Admin',
  email: 'admin@example.com',
  phone: '+1 555 0148',
  role: 'admin',
  department: 'Platform',
  bio: 'Owns dashboard operations, admin workflows, and access policy review.',
  avatarUrl: 'https://picsum.photos/seed/admin-portrait/160/160',
  lastPasswordChangeAt: '2026-06-01',
  activeSessions: 3,
}

function wait(ms = 260) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

function syncSession(nextProfile: Profile) {
  const session = ensureDemoSession()
  setSession({
    ...session,
    user: {
      ...session.user,
      name: nextProfile.fullName,
      email: nextProfile.email,
      role: nextProfile.role,
      avatarUrl: nextProfile.avatarUrl,
      permissions: rolePermissions[nextProfile.role],
    },
  })
}

export const profileApi = {
  async getMe(): Promise<Profile> {
    await wait(180)
    return profile
  },

  async updateMe(payload: UpdateProfilePayload): Promise<Profile> {
    await wait()
    profile = {
      ...profile,
      ...payload,
    }
    syncSession(profile)
    return profile
  },

  async changePassword(payload: ChangePasswordPayload) {
    await wait()
    if (!payload.currentPassword || !payload.newPassword) {
      throw new Error('Invalid password payload')
    }
    profile = {
      ...profile,
      lastPasswordChangeAt: new Date().toISOString().slice(0, 10),
    }
    return { ok: true }
  },

  async uploadAvatar(payload: UploadAvatarPayload): Promise<Profile> {
    await wait(220)
    const avatarUrl = URL.createObjectURL(payload.file)
    profile = {
      ...profile,
      avatarUrl,
    }
    syncSession(profile)
    return profile
  },

  async logoutAllDevices() {
    await wait(220)
    profile = {
      ...profile,
      activeSessions: 1,
    }
    return { ok: true }
  },
}
