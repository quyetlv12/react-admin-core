import { Search, SlidersHorizontal } from 'lucide-react'
import type { ReactNode } from 'react'
import { Input } from '@/components/ui/input'

type DataToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  filter?: ReactNode
  action?: ReactNode
}

export function DataToolbar({ search, onSearchChange, searchPlaceholder = 'Search', filter, action }: DataToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border bg-[hsl(var(--card))] p-3 shadow-sm md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
          <Input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder={searchPlaceholder} className="pl-9" />
        </div>
        {filter ? (
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            {filter}
          </div>
        ) : null}
      </div>
      {action}
    </div>
  )
}
