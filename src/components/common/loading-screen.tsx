import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function LoadingScreen({ label = 'Loading workspace', className }: { label?: string; className?: string }) {
  return (
    <div className={cn('rounded-2xl border bg-[hsl(var(--card))] p-5 shadow-sm', className)} aria-label={label}>
      <div className="space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="grid grid-cols-[2fr_1fr_1fr_.6fr] gap-3">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
