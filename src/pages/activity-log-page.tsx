import { formatDistanceToNow } from 'date-fns'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent } from '@/components/ui/card'

const activities = [
  ['User role changed', new Date(Date.now() - 8 * 60_000)],
  ['Settings updated', new Date(Date.now() - 42 * 60_000)],
  ['Report exported', new Date(Date.now() - 6 * 60 * 60_000)],
]

export function ActivityLogPage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Activity log" description="Audit-ready activity feed for admin events." />
      <Card>
        <CardContent className="flex flex-col gap-3 pt-[var(--card-padding)]">
          {activities.map(([title, date]) => (
            <div key={String(title)} className="flex items-center justify-between rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--surface))] p-3">
              <span className="text-sm font-medium">{String(title)}</span>
              <span className="text-xs text-[hsl(var(--muted-foreground))]">{formatDistanceToNow(date as Date)} ago</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
