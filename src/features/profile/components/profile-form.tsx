import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { FormInput } from '@/components/form/form-input'
import { FormTextarea } from '@/components/form/form-textarea'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { profileSchema, type ProfileFormValues } from '../schemas/profile.schema'
import type { Profile } from '../types/profile.type'

type ProfileFormProps = {
  profile: Profile
  loading?: boolean
  onSubmit: (values: ProfileFormValues) => void
}

export function ProfileForm({ profile, loading, onSubmit }: ProfileFormProps) {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: profile.fullName,
      phone: profile.phone ?? '',
      department: profile.department ?? '',
      bio: profile.bio ?? '',
    },
  })

  useEffect(() => {
    form.reset({
      fullName: profile.fullName,
      phone: profile.phone ?? '',
      department: profile.department ?? '',
      bio: profile.bio ?? '',
    })
  }, [form, profile])

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <FormInput
          name="fullName"
          register={form.register}
          label="Full name"
          required
          error={form.formState.errors.fullName?.message}
          disabled={loading}
        />
        <div className="space-y-2">
          <Label>Email</Label>
          <Input value={profile.email} readOnly disabled />
        </div>
        <FormInput
          name="phone"
          register={form.register}
          label="Phone"
          error={form.formState.errors.phone?.message}
          disabled={loading}
        />
        <div className="space-y-2">
          <Label>Role</Label>
          <Input value={profile.role} readOnly disabled className="capitalize" />
        </div>
        <FormInput
          name="department"
          register={form.register}
          label="Department"
          error={form.formState.errors.department?.message}
          disabled={loading}
        />
      </div>
      <FormTextarea
        name="bio"
        register={form.register}
        label="Bio"
        maxLength={300}
        error={form.formState.errors.bio?.message}
        disabled={loading}
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
