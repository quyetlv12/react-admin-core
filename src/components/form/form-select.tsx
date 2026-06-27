import type { Control, FieldValues, Path } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormFieldWrapper } from './form-field-wrapper'

export type SelectOption = {
  label: string
  value: string
}

type FormSelectProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label?: string
  error?: string
  required?: boolean
  placeholder?: string
  options: SelectOption[]
  disabled?: boolean
}

export function FormSelect<T extends FieldValues>({ control, name, label, error, required, placeholder = 'Select', options, disabled }: FormSelectProps<T>) {
  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange} disabled={disabled}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </FormFieldWrapper>
  )
}
