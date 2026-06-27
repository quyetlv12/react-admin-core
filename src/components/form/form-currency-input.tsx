import CurrencyInput, { type IntlConfig } from 'react-currency-input-field'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { cn } from '@/lib/utils'
import { FormFieldWrapper } from './form-field-wrapper'

export interface FormCurrencyInputProps<T extends FieldValues> {
  name: FieldPath<T>
  control: Control<T>
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  loading?: boolean
  prefix?: string
  suffix?: string
  decimalsLimit?: number
  decimalScale?: number
  allowNegativeValue?: boolean
  groupSeparator?: string
  decimalSeparator?: string
  intlConfig?: IntlConfig
  className?: string
  helperText?: string
}

export function FormCurrencyInput<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  required,
  disabled,
  loading,
  prefix,
  suffix,
  decimalsLimit = 2,
  decimalScale,
  allowNegativeValue = false,
  groupSeparator = ',',
  decimalSeparator = '.',
  intlConfig,
  className,
  helperText,
}: FormCurrencyInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FormFieldWrapper
          label={label}
          required={required}
          error={fieldState.error?.message}
          helperText={helperText}
        >
          <CurrencyInput
            id={name}
            name={name}
            value={typeof field.value === 'number' ? field.value : ''}
            placeholder={placeholder}
            disabled={disabled || loading}
            prefix={prefix}
            suffix={suffix}
            decimalsLimit={decimalsLimit}
            decimalScale={decimalScale}
            allowNegativeValue={allowNegativeValue}
            groupSeparator={groupSeparator}
            decimalSeparator={decimalSeparator}
            intlConfig={intlConfig}
            inputMode="decimal"
            aria-invalid={Boolean(fieldState.error)}
            onBlur={field.onBlur}
            onValueChange={(_, __, values) => {
              field.onChange(values?.float ?? undefined)
            }}
            className={cn(
              'flex h-[var(--control-height)] w-full rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--card))] px-[var(--control-px)] py-2 text-sm text-[hsl(var(--foreground))] shadow-sm outline-none transition-all duration-200 ease-out placeholder:text-[hsl(var(--muted-foreground))] focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] disabled:cursor-not-allowed disabled:opacity-60',
              fieldState.error && 'border-[hsl(var(--destructive))] focus-visible:ring-[hsl(var(--destructive)/0.35)]',
              className,
            )}
          />
        </FormFieldWrapper>
      )}
    />
  )
}
