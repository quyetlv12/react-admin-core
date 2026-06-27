import { DayPicker, type DayPickerProps } from 'react-day-picker'
import 'react-day-picker/style.css'
import { cn } from '@/lib/utils'

export function Calendar({ className, classNames, ...props }: DayPickerProps) {
  return (
    <DayPicker
      className={cn('rounded-[var(--radius)] border bg-[hsl(var(--popover))] p-3 text-[hsl(var(--popover-foreground))] shadow-sm', className)}
      classNames={{
        today: 'font-bold text-[hsl(var(--primary))]',
        selected: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-md',
        ...classNames,
      }}
      {...props}
    />
  )
}
