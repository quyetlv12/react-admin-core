import type { Control, FieldValues, Path } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import ReactSelect from 'react-select'
import type { SelectOption } from './form-select'
import { FormFieldWrapper } from './form-field-wrapper'

type FormReactSelectProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label?: string
  error?: string
  required?: boolean
  options: SelectOption[]
  placeholder?: string
  isMulti?: boolean
  disabled?: boolean
}

export function FormReactSelect<T extends FieldValues>({ control, name, label, error, required, options, placeholder, isMulti, disabled }: FormReactSelectProps<T>) {
  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <ReactSelect
            options={options}
            isMulti={isMulti}
            isDisabled={disabled}
            placeholder={placeholder}
            value={isMulti ? options.filter((option) => Array.isArray(field.value) && field.value.includes(option.value)) : options.find((option) => option.value === field.value)}
            onChange={(selected) => {
              if (Array.isArray(selected)) {
                field.onChange(selected.map((option) => option.value))
                return
              }
              field.onChange((selected as SelectOption | null)?.value ?? '')
            }}
            classNamePrefix="admin-select"
            styles={{
              control: (base) => ({ ...base, minHeight: 40, borderColor: 'hsl(var(--border))', background: 'hsl(var(--background) / .78)' }),
              menu: (base) => ({ ...base, zIndex: 60 }),
            }}
          />
        )}
      />
    </FormFieldWrapper>
  )
}
