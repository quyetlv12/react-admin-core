import { flexRender, getCoreRowModel, getSortedRowModel, useReactTable, type SortingState } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { EmptyState } from '@/components/common/empty-state'
import { LoadingScreen } from '@/components/common/loading-screen'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { DataTableColumnHeader } from './data-table-column-header'
import { DataTablePagination } from './data-table-pagination'
import { DataTableRowActions, type RowAction } from './data-table-row-actions'

export type DataTableColumn<T> = {
  key: keyof T | string
  header: string
  sortable?: boolean
  className?: string
  render?: (row: T) => React.ReactNode
}

type DataTableProps<T extends { id: string }> = {
  columns: DataTableColumn<T>[]
  data: T[]
  total: number
  page: number
  pageSize: number
  loading?: boolean
  selectable?: boolean
  actions?: RowAction<T>[]
  onPageChange: (page: number) => void
}

export function DataTable<T extends { id: string }>({ columns, data, total, page, pageSize, loading, selectable, actions, onPageChange }: DataTableProps<T>) {
  const [selected, setSelected] = useState<string[]>([])
  const [sorting, setSorting] = useState<SortingState>([])

  const tableColumns = useMemo(
    () =>
      columns.map((column) => ({
        id: String(column.key),
        accessorKey: String(column.key),
        enableSorting: column.sortable,
        header: ({ column: tableColumn }: { column: { getIsSorted: () => false | 'asc' | 'desc'; toggleSorting: () => void } }) => (
          <DataTableColumnHeader
            title={column.header}
            sortable={column.sortable}
            sortDirection={tableColumn.getIsSorted() || null}
            onSort={() => tableColumn.toggleSorting()}
          />
        ),
        cell: ({ row }: { row: { original: T } }) => (column.render ? column.render(row.original) : String(row.original[column.key as keyof T] ?? '')),
      })),
    [columns],
  )

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  if (loading) return <LoadingScreen label="Loading table data" />
  if (data.length === 0) return <EmptyState title="No records found" description="Try another search or create the first record." />

  return (
    <div className="overflow-hidden rounded-2xl border bg-[hsl(var(--card))] shadow-sm">
      <div className="overflow-x-auto">
        <Table className="min-w-[760px]">
          <TableHeader className="bg-[hsl(var(--surface))]">
            <TableRow>
              {selectable ? (
                <TableHead className="w-12">
                  <Checkbox
                    checked={selected.length === data.length}
                    onCheckedChange={(checked) => setSelected(checked ? data.map((row) => row.id) : [])}
                  />
                </TableHead>
              ) : null}
              {table.getHeaderGroups().map((headerGroup) =>
                headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className={cn(columns.find((column) => String(column.key) === header.id)?.className)}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                )),
              )}
              {actions ? <TableHead className="w-16" /> : null}
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((tableRow) => {
              const row = tableRow.original
              return (
              <TableRow key={row.id} animate={data.length <= 50} index={tableRow.index}>
                {selectable ? (
                  <TableCell>
                    <Checkbox
                      checked={selected.includes(row.id)}
                      onCheckedChange={(checked) => setSelected((current) => (checked ? [...current, row.id] : current.filter((id) => id !== row.id)))}
                    />
                  </TableCell>
                ) : null}
                {tableRow.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={cn(columns.find((column) => String(column.key) === cell.column.id)?.className)}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
                {actions ? (
                  <TableCell className="text-right">
                    <DataTableRowActions row={row} actions={actions} />
                  </TableCell>
                ) : null}
              </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination page={page} pageSize={pageSize} total={total} onPageChange={onPageChange} />
    </div>
  )
}
