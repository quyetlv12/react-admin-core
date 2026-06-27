import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { profileApi } from '../api/profile.api'

export function useChangePassword() {
  return useMutation({
    mutationFn: profileApi.changePassword,
    onSuccess: () => toast.success('Password changed'),
    onError: () => toast.error('Password change failed'),
  })
}
