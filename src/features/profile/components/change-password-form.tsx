import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FormInput } from '@/components/form/form-input'
import { Button } from '@/components/ui/button'
import { changePasswordSchema, type ChangePasswordFormValues } from '../schemas/change-password.schema'

type ChangePasswordFormProps = {
  loading?: boolean
  onSubmit: (values: ChangePasswordFormValues, reset: () => void) => void
}

function getPasswordStrength(password: string) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
  ]
  return checks.filter(Boolean).length
}

export function ChangePasswordForm({ loading, onSubmit }: ChangePasswordFormProps) {
  const [visible, setVisible] = useState(false)
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })
  const newPassword = form.watch('newPassword')
  const strength = useMemo(() => getPasswordStrength(newPassword), [newPassword])
  const strengthText = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][strength]

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit((values) => onSubmit(values, () => form.reset()))}>
      <FormInput
        name="currentPassword"
        register={form.register}
        label="Current password"
        required
        type={visible ? 'text' : 'password'}
        autoComplete="current-password"
        error={form.formState.errors.currentPassword?.message}
        disabled={loading}
      />
      <FormInput
        name="newPassword"
        register={form.register}
        label="New password"
        required
        type={visible ? 'text' : 'password'}
        autoComplete="new-password"
        error={form.formState.errors.newPassword?.message}
        disabled={loading}
      />
      <div className="space-y-2">
        <div className="grid grid-cols-4 gap-1">
          {Array.from({ length: 4 }).map((_, index) => (
            <span
              key={index}
              className="h-1.5 rounded-full bg-[hsl(var(--muted))] data-[active=true]:bg-[hsl(var(--primary))]"
              data-active={index < strength}
            />
          ))}
        </div>
        <p className="text-xs text-[hsl(var(--muted-foreground))]">{strengthText}</p>
      </div>
      <FormInput
        name="confirmPassword"
        register={form.register}
        label="Confirm new password"
        required
        type={visible ? 'text' : 'password'}
        autoComplete="new-password"
        error={form.formState.errors.confirmPassword?.message}
        disabled={loading}
      />
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
        <Button type="button" variant="outline" onClick={() => setVisible((current) => !current)}>
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {visible ? 'Hide password' : 'Show password'}
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Changing...' : 'Change password'}
        </Button>
      </div>
    </form>
  )
}
