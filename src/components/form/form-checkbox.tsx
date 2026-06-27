import type { Control, FieldValues, Path } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

type FormCheckboxProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label: string
  disabled?: boolean
}

export function FormCheckbox<T extends FieldValues>({ control, name, label, disabled }: FormCheckboxProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <label className="flex items-center gap-2">
          <Checkbox checked={Boolean(field.value)} onCheckedChange={field.onChange} disabled={disabled} />
          <Label>{label}</Label>
        </label>
      )}
    />
  )
}
