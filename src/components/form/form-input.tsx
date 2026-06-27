import type { FieldValues, Path, UseFormRegister } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { FormFieldWrapper } from './form-field-wrapper'

type FormInputProps<T extends FieldValues> = {
  name: Path<T>
  register: UseFormRegister<T>
  label?: string
  error?: string
  required?: boolean
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'>

export function FormInput<T extends FieldValues>({ name, register, label, error, required, ...props }: FormInputProps<T>) {
  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <Input {...register(name)} aria-invalid={Boolean(error)} {...props} />
    </FormFieldWrapper>
  )
}
