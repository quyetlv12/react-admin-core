import type { Control, FieldValues, Path } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

type FormSwitchProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label: string
  disabled?: boolean
}

export function FormSwitch<T extends FieldValues>({ control, name, label, disabled }: FormSwitchProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex items-center justify-between rounded-xl border bg-[hsl(var(--card))] p-3 transition-all duration-200 ease-out">
          <Label>{label}</Label>
          <Switch checked={Boolean(field.value)} onCheckedChange={field.onChange} disabled={disabled} />
        </div>
      )}
    />
  )
}
