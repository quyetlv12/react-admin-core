import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function StatCard({ title, value, change, icon: Icon }: { title: string; value: string; change: string; icon: LucideIcon }) {
  return (
    <Card className="group overflow-hidden">
      <CardContent className="flex items-start justify-between p-5">
        <div>
          <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
          <p className="mt-2 text-xs font-medium text-[hsl(var(--success))]">{change}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[hsl(var(--muted))] transition-all duration-200 ease-out group-hover:scale-105">
          <Icon className="h-5 w-5 text-[hsl(var(--muted-foreground))]" />
        </div>
      </CardContent>
    </Card>
  )
}
