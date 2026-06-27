import { createElement, type ComponentType, type ReactNode } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableRowActions, type RowAction } from '@/components/table/data-table-row-actions'

export type AppDataTableRowAction<TData> = RowAction<TData>

export type StatusTone = 'success' | 'warning' | 'destructive' | 'default'

const statusToneClass: Record<StatusTone, string> = {
  success: 'border-[hsl(var(--success)/0.22)] bg-[hsl(var(--success-muted))] text-[hsl(var(--success-foreground))]',
  warning: 'border-[hsl(var(--warning)/0.24)] bg-[hsl(var(--warning-muted))] text-[hsl(var(--warning-foreground))]',
  destructive: 'border-[hsl(var(--destructive)/0.22)] bg-[hsl(var(--destructive-muted))] text-[hsl(var(--destructive))]',
  default: 'bg-[hsl(var(--surface))] text-[hsl(var(--muted-foreground))]',
}

function readValue<TData>(row: TData, key: keyof TData | string) {
  if (typeof key !== 'string') return row[key]
  return key.split('.').reduce<unknown>((value, part) => {
    if (value && typeof value === 'object' && part in value) {
      return (value as Record<string, unknown>)[part]
    }
    return undefined
  }, row)
}

export function createTextColumn<TData>(
  key: keyof TData | string,
  header: string,
  options?: Partial<ColumnDef<TData>>,
): ColumnDef<TData> {
  return {
    id: String(key),
    accessorFn: (row) => readValue(row, key),
    header,
    cell: ({ getValue }) => String(getValue() ?? '-'),
    ...options,
  }
}

export function createStatusColumn<TData>(
  key: keyof TData | string,
  header = 'Status',
  toneMap: Record<string, StatusTone> = {},
): ColumnDef<TData> {
  return {
    id: String(key),
    accessorFn: (row) => readValue(row, key),
    header,
    cell: ({ getValue }) => {
      const value = String(getValue() ?? '')
      const tone = toneMap[value] ?? 'default'
      return createElement(Badge, { className: statusToneClass[tone] }, value || '-')
    },
  }
}

export function createDateColumn<TData>(
  key: keyof TData | string,
  header: string,
  dateFormat = 'MMM d, yyyy',
): ColumnDef<TData> {
  return {
    id: String(key),
    accessorFn: (row) => readValue(row, key),
    header,
    cell: ({ getValue }) => {
      const value = getValue()
      if (!value) return '-'
      return format(new Date(String(value)), dateFormat)
    },
  }
}

export function createCurrencyColumn<TData>(
  key: keyof TData | string,
  header: string,
  options: Intl.NumberFormatOptions & { locale?: string } = {},
): ColumnDef<TData> {
  const { locale = 'en-US', ...formatOptions } = options
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
    ...formatOptions,
  })

  return {
    id: String(key),
    accessorFn: (row) => readValue(row, key),
    header,
    cell: ({ getValue }) => {
      const value = Number(getValue() ?? 0)
      return Number.isFinite(value) ? formatter.format(value) : '-'
    },
  }
}

export function createActionsColumn<TData>(
  actions: RowAction<TData>[] | ((row: TData) => RowAction<TData>[]),
): ColumnDef<TData> {
  return {
    id: 'actions',
    enableHiding: false,
    enableSorting: false,
    header: '',
    cell: ({ row }) =>
      createElement(DataTableRowActions<TData>, {
        row: row.original,
        actions: typeof actions === 'function' ? actions(row.original) : actions,
      }),
  }
}

export function createSelectColumn<TData>(): ColumnDef<TData> {
  return {
    id: 'select',
    enableHiding: false,
    enableSorting: false,
    header: ({ table }) =>
      createElement(Checkbox, {
        checked: table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() ? 'indeterminate' : false),
        onCheckedChange: (value) => table.toggleAllPageRowsSelected(Boolean(value)),
        'aria-label': 'Select all rows',
      }),
    cell: ({ row }) =>
      createElement(Checkbox, {
        checked: row.getIsSelected(),
        onCheckedChange: (value) => row.toggleSelected(Boolean(value)),
        'aria-label': 'Select row',
      }),
  }
}

export type AppDataTableCellRenderer<TData> = (row: TData) => ReactNode
export type AppDataTableIcon = ComponentType<{ className?: string }>
