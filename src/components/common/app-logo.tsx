import { Boxes } from 'lucide-react'
import { appConfig } from '@/config/app.config'
import { cn } from '@/lib/utils'

export function AppLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-[calc(var(--radius)_-_0.25rem)] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm">
        <Boxes className="h-5 w-5" />
      </div>
      <div className={cn('leading-tight', compact && 'hidden')}>
        <p className="text-sm font-semibold tracking-normal">{appConfig.name}</p>
        <p className="text-xs text-[hsl(var(--muted-foreground))]">Reusable admin foundation</p>
      </div>
    </div>
  )
}
