import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { profileApi } from '../api/profile.api'

export const profileKeys = {
  all: ['profile'] as const,
  me: () => [...profileKeys.all, 'me'] as const,
}

export function useProfile() {
  return useQuery({
    queryKey: profileKeys.me(),
    queryFn: profileApi.getMe,
  })
}

export function useUploadAvatar() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: profileApi.uploadAvatar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.me() })
      toast.success('Avatar updated')
    },
    onError: () => toast.error('Avatar upload failed'),
  })
}

export function useLogoutAllDevices() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: profileApi.logoutAllDevices,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.me() })
      toast.success('Other sessions signed out')
    },
    onError: () => toast.error('Unable to sign out other sessions'),
  })
}
