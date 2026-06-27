import type { ColumnDef } from '@tanstack/react-table'
import { PageHeader } from '@/components/common/page-header'
import { AppDataTable } from '@/components/table/app-data-table'
import { createStatusColumn, createTextColumn } from '@/types/table'

type DemoRow = { id: string; name: string; status: string; owner: string }

const rows: DemoRow[] = [
  { id: '1', name: 'Billing sync', status: 'active', owner: 'Platform' },
  { id: '2', name: 'Audit export', status: 'queued', owner: 'Security' },
  { id: '3', name: 'CRM import', status: 'done', owner: 'Revenue' },
]

const columns: ColumnDef<DemoRow>[] = [
  createTextColumn<DemoRow>('name', 'Name'),
  createStatusColumn<DemoRow>('status', 'Status', {
    active: 'success',
    queued: 'warning',
    done: 'success',
  }),
  createTextColumn<DemoRow>('owner', 'Owner'),
]

export function TableDemoPage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Table demo" description="TanStack Table powered reusable table." />
      <AppDataTable columns={columns} data={rows} total={rows.length} enablePagination={false} />
    </div>
  )
}
