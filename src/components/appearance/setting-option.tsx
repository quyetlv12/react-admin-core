import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SettingOptionProps = {
  active: boolean
  title: string
  description?: string
  preview?: ReactNode
  onClick: () => void
}

export function SettingOption({ active, title, description, preview, onClick }: SettingOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative flex min-h-24 w-full flex-col gap-3 rounded-[var(--radius)] border bg-[hsl(var(--card))] p-3 text-left transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))]',
        active && 'border-[hsl(var(--primary))] ring-2 ring-[hsl(var(--primary)/0.12)]',
      )}
    >
      {active ? (
        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
          <Check className="h-3.5 w-3.5" />
        </span>
      ) : null}
      {preview}
      <span>
        <span className="block text-sm font-medium">{title}</span>
        {description ? <span className="mt-1 block text-xs leading-5 text-[hsl(var(--muted-foreground))]">{description}</span> : null}
      </span>
    </button>
  )
}
