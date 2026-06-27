import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Table } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type LegacyDataTablePaginationProps = {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
}

type TanStackDataTablePaginationProps<TData> = {
  table: Table<TData>
  total?: number
}

type DataTablePaginationProps<TData> = LegacyDataTablePaginationProps | TanStackDataTablePaginationProps<TData>

export function DataTablePagination<TData>(props: DataTablePaginationProps<TData>) {
  if ('table' in props) {
    const { table, total } = props
    const pageIndex = table.getState().pagination.pageIndex
    const pageSize = table.getState().pagination.pageSize
    const selected = table.getFilteredSelectedRowModel().rows.length
    const visible = table.getRowModel().rows.length

    return (
      <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm text-[hsl(var(--muted-foreground))] lg:flex-row lg:items-center lg:justify-between">
        <span>
          {selected > 0 ? `${selected} selected. ` : null}
          Showing {visible} of {total ?? table.getFilteredRowModel().rows.length} records.
        </span>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Select
            value={String(pageSize)}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger className="h-9 w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 20, 30, 50].map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size} / page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="whitespace-nowrap">
            Page {pageIndex + 1} of {Math.max(1, table.getPageCount())}
          </span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const { page, pageSize, total, onPageChange } = props
  const pages = Math.max(1, Math.ceil(total / pageSize))

  return (
    <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm text-[hsl(var(--muted-foreground))] sm:flex-row sm:items-center sm:justify-between">
      <span>
        Page {page} of {pages}. {total} total.
      </span>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button variant="outline" size="sm" onClick={() => onPageChange(page + 1)} disabled={page >= pages}>
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
