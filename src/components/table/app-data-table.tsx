import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type OnChangeFn,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from '@tanstack/react-table'
import { useMemo, useState, type ReactNode } from 'react'
import { ErrorState } from '@/components/common/error-state'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { DataTableColumnHeader } from './data-table-column-header'
import { DataTableEmpty } from './data-table-empty'
import { DataTableLoading } from './data-table-loading'
import { DataTablePagination } from './data-table-pagination'
import { DataTableToolbar } from './data-table-toolbar'

export interface AppDataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]

  loading?: boolean
  error?: Error | null

  search?: string
  searchKey?: string
  searchPlaceholder?: string

  enableSearch?: boolean
  enableSorting?: boolean
  enablePagination?: boolean
  enableRowSelection?: boolean
  enableColumnVisibility?: boolean
  stickyHeader?: boolean

  pageCount?: number
  pageIndex?: number
  pageSize?: number
  total?: number

  sorting?: SortingState
  columnFilters?: ColumnFiltersState
  columnVisibility?: VisibilityState
  rowSelection?: RowSelectionState

  getRowId?: (row: TData, index: number) => string

  onPaginationChange?: (pagination: {
    pageIndex: number
    pageSize: number
  }) => void

  onSortingChange?: (sorting: SortingState) => void
  onSearchChange?: (value: string) => void

  toolbarActions?: ReactNode
  bulkActions?: ReactNode
  emptyText?: string
}

function defaultGetRowId<TData>(row: TData, index: number) {
  if (row && typeof row === 'object' && 'id' in row) {
    const id = (row as { id?: unknown }).id
    if (typeof id === 'string' || typeof id === 'number') return String(id)
  }
  return String(index)
}

function readSearchValue<TData>(row: TData, key?: string) {
  if (!key) return Object.values(row as Record<string, unknown>).join(' ')
  return key.split('.').reduce<unknown>((value, part) => {
    if (value && typeof value === 'object' && part in value) {
      return (value as Record<string, unknown>)[part]
    }
    return undefined
  }, row)
}

export function AppDataTable<TData, TValue>({
  columns,
  data,
  loading,
  error,
  search,
  searchKey,
  searchPlaceholder,
  enableSearch = true,
  enableSorting = true,
  enablePagination = true,
  enableRowSelection = false,
  enableColumnVisibility = true,
  stickyHeader,
  pageCount,
  pageIndex,
  pageSize,
  total,
  sorting,
  columnFilters,
  columnVisibility,
  rowSelection,
  getRowId = defaultGetRowId,
  onPaginationChange,
  onSortingChange,
  onSearchChange,
  toolbarActions,
  bulkActions,
  emptyText,
}: AppDataTableProps<TData, TValue>) {
  const [internalSearch, setInternalSearch] = useState('')
  const [internalSorting, setInternalSorting] = useState<SortingState>([])
  const [internalColumnFilters, setInternalColumnFilters] = useState<ColumnFiltersState>([])
  const [internalColumnVisibility, setInternalColumnVisibility] = useState<VisibilityState>({})
  const [internalRowSelection, setInternalRowSelection] = useState<RowSelectionState>({})
  const [internalPagination, setInternalPagination] = useState<PaginationState>({
    pageIndex: pageIndex ?? 0,
    pageSize: pageSize ?? 10,
  })

  const searchValue = search ?? internalSearch
  const tableSorting = sorting ?? internalSorting
  const tableColumnFilters = columnFilters ?? internalColumnFilters
  const tableColumnVisibility = columnVisibility ?? internalColumnVisibility
  const tableRowSelection = rowSelection ?? internalRowSelection
  const tablePagination = {
    pageIndex: pageIndex ?? internalPagination.pageIndex,
    pageSize: pageSize ?? internalPagination.pageSize,
  }
  const manualPagination = Boolean(onPaginationChange || pageCount !== undefined)
  const manualSorting = Boolean(onSortingChange)
  const manualFiltering = Boolean(onSearchChange)

  const filteredData = useMemo(() => {
    if (!enableSearch || manualFiltering || !searchValue.trim()) return data

    const normalizedSearch = searchValue.trim().toLowerCase()
    return data.filter((row) => String(readSearchValue(row, searchKey) ?? '').toLowerCase().includes(normalizedSearch))
  }, [data, enableSearch, manualFiltering, searchKey, searchValue])

  const handlePaginationChange: OnChangeFn<PaginationState> = (updater) => {
    const next = typeof updater === 'function' ? updater(tablePagination) : updater
    setInternalPagination(next)
    onPaginationChange?.(next)
  }

  const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
    const next = typeof updater === 'function' ? updater(tableSorting) : updater
    setInternalSorting(next)
    onSortingChange?.(next)
  }

  const table = useReactTable({
    data: filteredData,
    columns,
    pageCount: manualPagination ? pageCount : undefined,
    getRowId,
    state: {
      pagination: tablePagination,
      sorting: tableSorting,
      columnFilters: tableColumnFilters,
      columnVisibility: tableColumnVisibility,
      rowSelection: tableRowSelection,
    },
    enableSorting,
    enableRowSelection,
    manualPagination,
    manualSorting,
    manualFiltering,
    onPaginationChange: handlePaginationChange,
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: columnFilters ? undefined : setInternalColumnFilters,
    onColumnVisibilityChange: columnVisibility ? undefined : setInternalColumnVisibility,
    onRowSelectionChange: rowSelection ? undefined : setInternalRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: manualSorting ? undefined : getSortedRowModel(),
    getPaginationRowModel: manualPagination || !enablePagination ? undefined : getPaginationRowModel(),
  })

  const visibleColumnCount = Math.max(1, table.getVisibleLeafColumns().length)

  function handleSearchChange(value: string) {
    setInternalSearch(value)
    table.setPageIndex(0)
    onSearchChange?.(value)
  }

  if (error) {
    return <ErrorState message={error.message || 'Unable to load table data.'} />
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-[hsl(var(--card))] shadow-sm">
      <DataTableToolbar
        table={table}
        enableSearch={enableSearch}
        enableColumnVisibility={enableColumnVisibility}
        search={searchValue}
        searchPlaceholder={searchPlaceholder}
        onSearchChange={handleSearchChange}
        toolbarActions={toolbarActions}
        bulkActions={bulkActions}
      />
      <div className="overflow-x-auto">
        <Table className="min-w-[760px]">
          <TableHeader className={cn('bg-[hsl(var(--surface))]', stickyHeader && 'sticky top-0 z-10')}>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : typeof header.column.columnDef.header === 'string' ? (
                      <DataTableColumnHeader
                        column={header.column}
                        title={header.column.columnDef.header}
                      />
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={visibleColumnCount} className="p-0">
                  <DataTableLoading columns={visibleColumnCount} />
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} animate={table.getRowModel().rows.length <= 50} index={row.index} data-state={row.getIsSelected() ? 'selected' : undefined}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={visibleColumnCount}>
                  <DataTableEmpty text={emptyText} />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {enablePagination ? <DataTablePagination table={table} total={total} /> : null}
    </div>
  )
}
