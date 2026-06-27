import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { setSession } from '@/lib/auth'
import { authApi } from '../api/auth.api'

export function useLogin() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (session) => {
      setSession(session)
      toast.success('Signed in')
      navigate('/')
    },
    onError: () => toast.error('Unable to sign in'),
  })
}
