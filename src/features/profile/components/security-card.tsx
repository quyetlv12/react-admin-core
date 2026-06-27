import { CalendarDays, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Profile } from '../types/profile.type'

type SecurityCardProps = {
  profile: Profile
  loading?: boolean
  onLogoutAllDevices: () => void
}

export function SecurityCard({ profile, loading, onLogoutAllDevices }: SecurityCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Security</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
          <ShieldCheck className="h-4 w-4" />
          {profile.activeSessions} active sessions
        </div>
        <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
          <CalendarDays className="h-4 w-4" />
          Password changed {profile.lastPasswordChangeAt ?? 'recently'}
        </div>
        <Button variant="outline" className="w-full" disabled={loading} onClick={onLogoutAllDevices}>
          {loading ? 'Signing out...' : 'Logout all devices'}
        </Button>
      </CardContent>
    </Card>
  )
}
