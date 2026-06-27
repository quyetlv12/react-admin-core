import type { FieldValues, Path, UseFormRegister } from 'react-hook-form'
import { FormInput } from './form-input'

type FormDatePickerProps<T extends FieldValues> = {
  name: Path<T>
  register: UseFormRegister<T>
  label?: string
  error?: string
  required?: boolean
  disabled?: boolean
}

export function FormDatePicker<T extends FieldValues>(props: FormDatePickerProps<T>) {
  return <FormInput type="date" {...props} />
}
