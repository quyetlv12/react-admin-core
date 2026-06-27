import type { FieldValues, Path, UseFormRegister } from 'react-hook-form'
import { Textarea } from '@/components/ui/textarea'
import { FormFieldWrapper } from './form-field-wrapper'

type FormTextareaProps<T extends FieldValues> = {
  name: Path<T>
  register: UseFormRegister<T>
  label?: string
  error?: string
  required?: boolean
} & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'>

export function FormTextarea<T extends FieldValues>({ name, register, label, error, required, ...props }: FormTextareaProps<T>) {
  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <Textarea {...register(name)} aria-invalid={Boolean(error)} {...props} />
    </FormFieldWrapper>
  )
}
