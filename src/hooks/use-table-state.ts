import { useCallback, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState, VisibilityState } from '@tanstack/react-table'
import { appConfig } from '@/config/app.config'
import { useDebounce } from './use-debounce'

export function useTableState(initialPageSize = appConfig.defaultPageSize) {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  })
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [search, setSearchValue] = useState('')
  const debouncedSearch = useDebounce(search)

  const setSearch = useCallback((value: string) => {
    setSearchValue(value)
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }, [])

  const resetPage = useCallback(() => {
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }, [])

  return useMemo(
    () => ({
      pagination,
      setPagination,
      sorting,
      setSorting,
      columnFilters,
      setColumnFilters,
      columnVisibility,
      setColumnVisibility,
      rowSelection,
      setRowSelection,
      search,
      debouncedSearch,
      setSearch,
      resetPage,
    }),
    [columnFilters, columnVisibility, debouncedSearch, pagination, resetPage, rowSelection, search, setSearch, sorting],
  )
}
