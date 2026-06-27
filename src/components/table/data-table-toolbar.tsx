import type { ReactNode } from 'react'
import { Search } from 'lucide-react'
import type { Table } from '@tanstack/react-table'
import { Input } from '@/components/ui/input'
import { DataTableViewOptions } from './data-table-view-options'

type DataTableToolbarProps<TData> = {
  table: Table<TData>
  enableSearch?: boolean
  enableColumnVisibility?: boolean
  search: string
  searchPlaceholder?: string
  onSearchChange: (value: string) => void
  toolbarActions?: ReactNode
  bulkActions?: ReactNode
}

export function DataTableToolbar<TData>({
  table,
  enableSearch,
  enableColumnVisibility,
  search,
  searchPlaceholder = 'Search',
  onSearchChange,
  toolbarActions,
  bulkActions,
}: DataTableToolbarProps<TData>) {
  const selectedCount = table.getFilteredSelectedRowModel().rows.length

  return (
    <div className="flex flex-col gap-3 border-b p-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        {enableSearch ? (
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            <Input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder}
              className="pl-9"
            />
          </div>
        ) : null}
        {toolbarActions}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {selectedCount > 0 && bulkActions ? (
          <div className="flex items-center gap-2 rounded-[calc(var(--radius)_-_0.5rem)] border bg-[hsl(var(--surface))] px-3 py-2 text-sm">
            <span className="font-medium">{selectedCount} selected</span>
            {bulkActions}
          </div>
        ) : null}
        {enableColumnVisibility ? <DataTableViewOptions table={table} /> : null}
      </div>
    </div>
  )
}
