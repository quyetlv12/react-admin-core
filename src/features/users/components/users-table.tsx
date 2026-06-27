import type { ColumnDef, PaginationState, SortingState } from '@tanstack/react-table'
import { Edit, Eye, Trash2 } from 'lucide-react'
import { useMemo, type ReactNode } from 'react'
import { AppDataTable } from '@/components/table/app-data-table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  createActionsColumn,
  createDateColumn,
  createSelectColumn,
  createStatusColumn,
  type AppDataTableRowAction,
} from '@/types/table'
import type { User } from '../types/user.types'

type UsersTableProps = {
  users: User[]
  total: number
  loading?: boolean
  error?: Error | null
  pageIndex: number
  pageSize: number
  sorting: SortingState
  search: string
  onPaginationChange: (pagination: PaginationState) => void
  onSortingChange: (sorting: SortingState) => void
  onSearchChange: (value: string) => void
  toolbarActions?: ReactNode
  bulkActions?: ReactNode
  onView: (user: User) => void
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export function UsersTable({
  users,
  total,
  loading,
  error,
  pageIndex,
  pageSize,
  sorting,
  search,
  onPaginationChange,
  onSortingChange,
  onSearchChange,
  toolbarActions,
  bulkActions,
  onView,
  onEdit,
  onDelete,
}: UsersTableProps) {
  const columns = useMemo<ColumnDef<User>[]>(
    () => {
      const actions: AppDataTableRowAction<User>[] = [
        { label: 'View', icon: Eye, onClick: onView },
        { label: 'Edit', icon: Edit, onClick: onEdit },
        { label: 'Delete', icon: Trash2, destructive: true, onClick: onDelete },
      ]

      return [
        createSelectColumn<User>(),
        {
          id: 'name',
          accessorKey: 'name',
          header: 'Name',
          cell: ({ row }) => {
            const user = row.original
            return (
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold">{user.name}</p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">{user.department}</p>
                </div>
              </div>
            )
          },
        },
        {
          id: 'email',
          accessorKey: 'email',
          header: 'Email',
        },
        {
          id: 'role',
          accessorKey: 'role',
          header: 'Role',
          cell: ({ getValue }) => <Badge className="capitalize">{String(getValue())}</Badge>,
        },
        createStatusColumn<User>('status', 'Status', {
          active: 'success',
          invited: 'warning',
          suspended: 'destructive',
        }),
        createDateColumn<User>('createdAt', 'Created At'),
        createActionsColumn<User>(actions),
      ]
    },
    [onDelete, onEdit, onView],
  )

  return (
    <AppDataTable
      columns={columns}
      data={users}
      loading={loading}
      error={error}
      search={search}
      searchKey="name"
      searchPlaceholder="Search users, email, role"
      enableRowSelection
      enableColumnVisibility
      pageIndex={pageIndex}
      pageSize={pageSize}
      pageCount={Math.max(1, Math.ceil(total / pageSize))}
      total={total}
      sorting={sorting}
      onPaginationChange={onPaginationChange}
      onSortingChange={onSortingChange}
      onSearchChange={onSearchChange}
      toolbarActions={toolbarActions}
      bulkActions={bulkActions}
      emptyText="No users found"
    />
  )
}
