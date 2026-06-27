import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'flex h-[var(--control-height)] w-full rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--card))] px-[var(--control-px)] py-2 text-sm text-[hsl(var(--foreground))] shadow-sm outline-none transition-all duration-200 ease-out placeholder:text-[hsl(var(--muted-foreground))] focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    />
  )
}
