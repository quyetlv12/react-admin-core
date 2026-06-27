import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function AppStatusBadge({ status }: { status: 'active' | 'invited' | 'suspended' | 'success' | 'warning' | 'error' }) {
  const tone = {
    active: 'border-[hsl(var(--success)/0.22)] bg-[hsl(var(--success-muted))] text-[hsl(var(--success-foreground))]',
    success: 'border-[hsl(var(--success)/0.22)] bg-[hsl(var(--success-muted))] text-[hsl(var(--success-foreground))]',
    invited: 'border-[hsl(var(--warning)/0.24)] bg-[hsl(var(--warning-muted))] text-[hsl(var(--warning-foreground))]',
    warning: 'border-[hsl(var(--warning)/0.24)] bg-[hsl(var(--warning-muted))] text-[hsl(var(--warning-foreground))]',
    suspended: 'border-[hsl(var(--destructive)/0.22)] bg-[hsl(var(--destructive-muted))] text-[hsl(var(--destructive))]',
    error: 'border-[hsl(var(--destructive)/0.22)] bg-[hsl(var(--destructive-muted))] text-[hsl(var(--destructive))]',
  }[status]

  return <Badge className={cn('capitalize', tone)}>{status}</Badge>
}
