import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'animate-[skeleton-pulse_1.4s_ease-in-out_infinite] rounded-[calc(var(--radius)_-_0.5rem)] bg-[hsl(var(--muted))]',
        className,
      )}
      {...props}
    />
  )
}
