import { Plus } from 'lucide-react'
import { EmptyState } from '@/components/common/empty-state'
import { PageHeader } from '@/components/common/page-header'

export function EmptyStatePage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Empty state" description="Reusable empty state surface with icon, copy, and action." />
      <EmptyState title="No projects yet" description="Create the first record to start populating this module." actionLabel="Create record" icon={Plus} onAction={() => undefined} />
    </div>
  )
}
