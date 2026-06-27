import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { profileApi } from '../api/profile.api'
import { profileKeys } from './use-profile'

export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: profileApi.updateMe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.me() })
      toast.success('Profile updated')
    },
    onError: () => toast.error('Profile update failed'),
  })
}
