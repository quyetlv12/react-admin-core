import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import type { Column } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'

export type SortDirection = 'asc' | 'desc' | null

type DataTableColumnHeaderProps<TData, TValue> = {
  title: string
  column?: Column<TData, TValue>
  sortable?: boolean
  sortDirection?: SortDirection
  onSort?: () => void
}

export function DataTableColumnHeader<TData, TValue>({
  title,
  column,
  sortable,
  sortDirection,
  onSort,
}: DataTableColumnHeaderProps<TData, TValue>) {
  const canSort = column ? column.getCanSort() : sortable
  if (!canSort) return <span>{title}</span>

  const direction = column ? column.getIsSorted() : sortDirection
  const Icon = direction === 'asc' ? ArrowUp : direction === 'desc' ? ArrowDown : ChevronsUpDown
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8"
      onClick={column ? () => column.toggleSorting(direction === 'asc') : onSort}
    >
      {title}
      <Icon className="h-4 w-4" />
    </Button>
  )
}
