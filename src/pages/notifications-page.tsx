import { Bell } from 'lucide-react'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent } from '@/components/ui/card'

const notifications = ['Build completed successfully', 'New user invited', 'Billing export ready', 'Security policy updated']

export function NotificationsPage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Notifications" description="Inbox pattern for admin alerts and system events." />
      <Card>
        <CardContent className="flex flex-col gap-3 pt-[var(--card-padding)]">
          {notifications.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--surface))] p-3">
              <Bell className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              <span className="text-sm font-medium">{item}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
