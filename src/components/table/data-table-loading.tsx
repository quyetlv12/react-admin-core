import { Skeleton } from '@/components/ui/skeleton'

export function DataTableLoading({ columns = 6, rows = 6 }: { columns?: number; rows?: number }) {
  return (
    <div className="space-y-2 p-4">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid gap-3" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: columns }).map((__, columnIndex) => (
            <Skeleton key={columnIndex} className="h-10" />
          ))}
        </div>
      ))}
    </div>
  )
}
