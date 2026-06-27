import type { Control, FieldValues, Path } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { UploadCloud } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { FormFieldWrapper } from './form-field-wrapper'

type FormUploadProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label?: string
  error?: string
  required?: boolean
  disabled?: boolean
}

export function FormUpload<T extends FieldValues>({ control, name, label, error, required, disabled }: FormUploadProps<T>) {
  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <DropzoneUpload disabled={disabled} value={field.value as File | null} onChange={field.onChange} />
        )}
      />
    </FormFieldWrapper>
  )
}

function DropzoneUpload({
  disabled,
  value,
  onChange,
}: {
  disabled?: boolean
  value?: File | null
  onChange: (file: File | null) => void
}) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    disabled,
    onDrop: (files) => onChange(files[0] ?? null),
  })

  return (
    <div
      {...getRootProps()}
      className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed bg-[hsl(var(--surface))] p-4 text-center text-sm text-[hsl(var(--muted-foreground))] transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))] data-[active=true]:border-[hsl(var(--primary))] data-[active=true]:bg-[hsl(var(--primary)/0.06)]"
      data-active={isDragActive}
    >
      <input {...getInputProps()} />
      <UploadCloud className="mb-2 h-6 w-6" />
      <span>{value?.name ?? 'Drop file or choose from device'}</span>
    </div>
  )
}
