import { ensureDemoSession } from '@/lib/auth'
import { PageHeader } from '@/components/common/page-header'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { AppStatusBadge } from '@/components/core/app-status-badge'

export function ProfilePage() {
  const session = ensureDemoSession()

  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Profile" description="Current user profile and role context." />
      <Card>
        <CardContent className="flex flex-col gap-5 pt-[var(--card-padding)] md:flex-row md:items-center">
          <Avatar className="h-20 w-20">
            <AvatarImage src={session.user.avatarUrl} alt={session.user.name} />
            <AvatarFallback>{session.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-2xl font-semibold">{session.user.name}</h2>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">{session.user.email}</p>
          </div>
          <AppStatusBadge status="success" />
        </CardContent>
      </Card>
    </div>
  )
}
