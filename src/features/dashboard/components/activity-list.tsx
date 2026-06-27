import { Badge } from '@/components/ui/badge'

const activities = [
  { title: 'Revenue sync completed', detail: 'Stripe ledger reconciled for APAC', tone: 'active' },
  { title: 'New manager invited', detail: 'Mina Park joined Revenue workspace', tone: 'invited' },
  { title: 'Permission rule changed', detail: 'users:delete limited to admin role', tone: 'active' },
  { title: 'Risk review flagged', detail: 'Suspended access reviewed by Finance', tone: 'suspended' },
]

const toneClass = {
  active: 'border-[hsl(var(--success)/0.22)] bg-[hsl(var(--success-muted))] text-[hsl(var(--success-foreground))]',
  invited: 'border-[hsl(var(--warning)/0.24)] bg-[hsl(var(--warning-muted))] text-[hsl(var(--warning-foreground))]',
  suspended: 'border-[hsl(var(--destructive)/0.22)] bg-[hsl(var(--destructive-muted))] text-[hsl(var(--destructive))]',
}

export function ActivityList() {
  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <div key={activity.title} className="flex items-start justify-between gap-4 rounded-xl border bg-[hsl(var(--surface))] p-3 transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))]">
          <div>
            <p className="font-bold">{activity.title}</p>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">{activity.detail}</p>
          </div>
          <Badge className={toneClass[activity.tone as keyof typeof toneClass]}>{activity.tone}</Badge>
        </div>
      ))}
    </div>
  )
}
