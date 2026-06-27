import { EmptyState } from '@/components/common/empty-state'

export function DataTableEmpty({ text = 'No records found' }: { text?: string }) {
  return <EmptyState title={text} description="Try another search or adjust the filters." />
}
