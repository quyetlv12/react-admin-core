import { useNavigate, useParams } from 'react-router-dom'
import { ErrorState } from '@/components/common/error-state'
import { LoadingScreen } from '@/components/common/loading-screen'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { useUpdateUser, useUserDetail } from '../hooks/use-users'
import type { UserFormValues } from '../schemas/user.schema'
import { UserForm } from '../components/user-form'

export function UserEditPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const user = useUserDetail(id)
  const updateUser = useUpdateUser(id)

  function onSubmit(values: UserFormValues) {
    updateUser.mutate(values, { onSuccess: () => navigate(`/users/${id}`) })
  }

  if (user.isLoading) return <LoadingScreen label="Loading user" />
  if (user.isError || !user.data) return <ErrorState message="Unable to load user." onRetry={() => user.refetch()} />

  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title={`Edit ${user.data.name}`} description="Update user identity, status, role, and preferences." />
      <Card>
        <CardContent className="pt-[var(--card-padding)]">
          <UserForm user={user.data} onSubmit={onSubmit} loading={updateUser.isPending} />
        </CardContent>
      </Card>
    </div>
  )
}
