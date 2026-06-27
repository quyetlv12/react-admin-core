import type { LucideIcon } from 'lucide-react'
import { Inbox } from 'lucide-react'
import type { ReactNode } from 'react'
import { ScaleIn } from '@/components/motion/scale-in'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type EmptyStateProps = {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  icon?: LucideIcon
  className?: string
  children?: ReactNode
}

export function EmptyState({ title, description, actionLabel, onAction, icon: Icon = Inbox, className, children }: EmptyStateProps) {
  return (
    <div className={cn('grid min-h-56 place-items-center rounded-2xl border border-dashed bg-[hsl(var(--card))] p-8 text-center shadow-sm', className)}>
      <div className="max-w-sm space-y-4">
        <ScaleIn className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--muted))]">
          <Icon className="h-6 w-6 text-[hsl(var(--muted-foreground))]" />
        </ScaleIn>
        <div>
          <h3 className="text-base font-bold">{title}</h3>
          {description ? <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">{description}</p> : null}
        </div>
        {children}
        {actionLabel && onAction ? <Button onClick={onAction}>{actionLabel}</Button> : null}
      </div>
    </div>
  )
}
