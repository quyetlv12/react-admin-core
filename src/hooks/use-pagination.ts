import { useMemo, useState } from 'react'
import { appConfig } from '@/config/app.config'

export function usePagination(initialPageSize = appConfig.defaultPageSize) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)

  return useMemo(
    () => ({
      page,
      pageSize,
      setPage,
      setPageSize,
      resetPage: () => setPage(1),
    }),
    [page, pageSize],
  )
}
