import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './button'

export function PaginationControls({
  page,
  pageCount,
  onPageChange,
}: {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
        <ChevronLeft className="h-4 w-4" />
        Previous
      </Button>
      <span className="text-sm text-[hsl(var(--muted-foreground))]">
        {page} / {pageCount}
      </span>
      <Button variant="outline" size="sm" onClick={() => onPageChange(page + 1)} disabled={page >= pageCount}>
        Next
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
