import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { FormDatePicker } from '@/components/form/form-date-picker'
import { FormInput } from '@/components/form/form-input'
import { FormReactSelect } from '@/components/form/form-react-select'
import { FormSelect } from '@/components/form/form-select'
import { FormSwitch } from '@/components/form/form-switch'
import { FormTextarea } from '@/components/form/form-textarea'
import { FormUpload } from '@/components/form/form-upload'
import { userSchema, type UserFormValues } from '../schemas/user.schema'
import type { User } from '../types/user.types'

type UserFormProps = {
  user?: User
  loading?: boolean
  onSubmit: (values: UserFormValues) => void
}

const roleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Manager', value: 'manager' },
  { label: 'Viewer', value: 'viewer' },
]

const statusOptions = [
  { label: 'Active', value: 'active' },
  { label: 'Invited', value: 'invited' },
  { label: 'Suspended', value: 'suspended' },
]

const focusOptions = [
  { label: 'Billing', value: 'billing' },
  { label: 'Security', value: 'security' },
  { label: 'Operations', value: 'operations' },
]

export function UserForm({ user, loading, onSubmit }: UserFormProps) {
  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      role: user?.role ?? 'viewer',
      status: user?.status ?? 'invited',
      department: user?.department ?? '',
      lastActiveAt: user?.lastActiveAt ?? new Date().toISOString().slice(0, 10),
      notes: user?.notes ?? '',
      receivesReports: true,
      focusAreas: [],
      avatar: undefined,
    },
  })

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <FormInput name="name" register={form.register} label="Name" required error={form.formState.errors.name?.message} disabled={loading} />
        <FormInput name="email" register={form.register} label="Email" required error={form.formState.errors.email?.message} disabled={loading} />
        <FormSelect control={form.control} name="role" label="Role" required options={roleOptions} error={form.formState.errors.role?.message} disabled={loading} />
        <FormSelect control={form.control} name="status" label="Status" required options={statusOptions} error={form.formState.errors.status?.message} disabled={loading} />
        <FormInput name="department" register={form.register} label="Department" required error={form.formState.errors.department?.message} disabled={loading} />
        <FormDatePicker name="lastActiveAt" register={form.register} label="Last active" required error={form.formState.errors.lastActiveAt?.message} disabled={loading} />
      </div>
      <FormReactSelect control={form.control} name="focusAreas" label="Focus areas" options={focusOptions} isMulti placeholder="Choose focus areas" disabled={loading} />
      <FormTextarea name="notes" register={form.register} label="Notes" error={form.formState.errors.notes?.message} disabled={loading} />
      <FormUpload control={form.control} name="avatar" label="Avatar" disabled={loading} />
      <FormSwitch control={form.control} name="receivesReports" label="Receive weekly admin reports" disabled={loading} />
      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : user ? 'Save changes' : 'Create user'}
        </Button>
      </div>
    </form>
  )
}
