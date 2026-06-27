import { Mail, ShieldCheck, Smartphone } from 'lucide-react'
import { AppStatusBadge } from '@/components/core/app-status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Profile } from '../types/profile.type'
import { ProfileAvatarUpload } from './profile-avatar-upload'

type AccountInfoCardProps = {
  profile: Profile
  avatarLoading?: boolean
  onAvatarUpload: (file: File) => void
}

export function AccountInfoCard({ profile, avatarLoading, onAvatarUpload }: AccountInfoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <ProfileAvatarUpload profile={profile} loading={avatarLoading} onUpload={onAvatarUpload} />
        <div className="text-center">
          <h2 className="text-xl font-semibold">{profile.fullName}</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">{profile.department || 'No department'}</p>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
            <Mail className="h-4 w-4" />
            {profile.email}
          </div>
          <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
            <ShieldCheck className="h-4 w-4" />
            <span className="capitalize">{profile.role}</span>
          </div>
          <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
            <Smartphone className="h-4 w-4" />
            {profile.activeSessions} active sessions
          </div>
        </div>
        <AppStatusBadge status="success" />
      </CardContent>
    </Card>
  )
}
