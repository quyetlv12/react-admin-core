import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PageHeader } from '@/components/common/page-header'
import { useConfirm } from '@/hooks/use-confirm'
import { useTableState } from '@/hooks/use-table-state'
import { useDeleteUser, useUsers } from '../hooks/use-users'
import type { User, UserStatus } from '../types/user.types'
import { UsersTable } from '../components/users-table'

export function UsersPage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<UserStatus | 'all'>('all')
  const tableState = useTableState()
  const confirm = useConfirm()
  const sort = tableState.sorting[0]

  const params = useMemo(
    () => ({
      search: tableState.debouncedSearch,
      status,
      page: tableState.pagination.pageIndex + 1,
      limit: tableState.pagination.pageSize,
      sortBy: sort?.id,
      sortOrder: sort ? (sort.desc ? 'desc' as const : 'asc' as const) : undefined,
    }),
    [sort, status, tableState.debouncedSearch, tableState.pagination.pageIndex, tableState.pagination.pageSize],
  )
  const users = useUsers(params)
  const deleteUser = useDeleteUser()

  async function onDelete(user: User) {
    const ok = await confirm({
      title: `Delete ${user.name}?`,
      description: 'This removes the user from the admin workspace. This action cannot be undone.',
      confirmText: 'Delete user',
      variant: 'destructive',
    })
    if (ok) deleteUser.mutate(user.id)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Reusable CRUD module with React Query, RHF/Zod form, confirm dialog, toast, pagination, filters, and row actions."
        action={<Button asChild><Link to="/users/new"><Plus className="h-4 w-4" />New user</Link></Button>}
      />
      <UsersTable
        users={users.data?.data ?? []}
        total={users.data?.total ?? 0}
        pageIndex={tableState.pagination.pageIndex}
        pageSize={tableState.pagination.pageSize}
        sorting={tableState.sorting}
        search={tableState.search}
        loading={users.isLoading}
        error={users.error instanceof Error ? users.error : null}
        onPaginationChange={(pagination) => tableState.setPagination(pagination)}
        onSortingChange={tableState.setSorting}
        onSearchChange={tableState.setSearch}
        toolbarActions={
          <Select value={status} onValueChange={(value) => {
            setStatus(value as UserStatus | 'all')
            tableState.resetPage()
          }}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="invited">Invited</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        }
        bulkActions={<Button variant="outline" size="sm">Bulk action</Button>}
        onView={(user) => navigate(`/users/${user.id}`)}
        onEdit={(user) => navigate(`/users/${user.id}/edit`)}
        onDelete={onDelete}
      />
    </div>
  )
}
