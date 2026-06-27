import { Mail, Pencil } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ErrorState } from '@/components/common/error-state'
import { LoadingScreen } from '@/components/common/loading-screen'
import { PageHeader } from '@/components/common/page-header'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AppStatusBadge } from '@/components/core/app-status-badge'
import { useUserDetail } from '../hooks/use-users'

export function UserDetailPage() {
  const { id = '' } = useParams()
  const user = useUserDetail(id)

  if (user.isLoading) return <LoadingScreen label="Loading user" />
  if (user.isError || !user.data) return <ErrorState message="Unable to load user detail." onRetry={() => user.refetch()} />

  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader
        title={user.data.name}
        description="User detail profile with role, status, audit context, and metadata."
        action={<Button asChild><Link to={`/users/${user.data.id}/edit`}><Pencil className="h-4 w-4" />Edit user</Link></Button>}
      />
      <div className="grid gap-[var(--layout-gap)] lg:grid-cols-[22rem_1fr]">
        <Card>
          <CardContent className="flex flex-col items-center gap-4 pt-[var(--card-padding)] text-center">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.data.avatarUrl} alt={user.data.name} />
              <AvatarFallback>{user.data.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold">{user.data.name}</h2>
              <p className="flex items-center justify-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                <Mail className="h-4 w-4" />
                {user.data.email}
              </p>
            </div>
            <AppStatusBadge status={user.data.status} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Account details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {[
              ['Role', user.data.role],
              ['Department', user.data.department],
              ['Created', user.data.createdAt],
              ['Last active', user.data.lastActiveAt],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--surface))] p-4">
                <p className="text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]">{label}</p>
                <p className="mt-2 font-medium capitalize">{value}</p>
              </div>
            ))}
            <div className="sm:col-span-2 rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--surface))] p-4">
              <p className="text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]">Notes</p>
              <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{user.data.notes ?? 'No notes yet.'}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
