import type { ReactNode } from 'react'
import { Label } from '@/components/ui/label'

type FormFieldWrapperProps = {
  label?: string
  required?: boolean
  error?: string
  helperText?: string
  children: ReactNode
}

export function FormFieldWrapper({ label, required, error, helperText, children }: FormFieldWrapperProps) {
  return (
    <div className="space-y-2">
      {label ? (
        <Label>
          {label}
          {required ? <span className="ml-1 text-[hsl(var(--destructive))]">*</span> : null}
        </Label>
      ) : null}
      {children}
      {helperText && !error ? <p className="text-xs text-[hsl(var(--muted-foreground))]">{helperText}</p> : null}
      {error ? <p className="text-xs font-semibold text-[hsl(var(--destructive))]">{error}</p> : null}
    </div>
  )
}
