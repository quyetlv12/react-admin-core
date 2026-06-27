import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { useCreateUser } from '../hooks/use-users'
import type { UserFormValues } from '../schemas/user.schema'
import { UserForm } from '../components/user-form'

export function UserCreatePage() {
  const navigate = useNavigate()
  const createUser = useCreateUser()

  function onSubmit(values: UserFormValues) {
    createUser.mutate(values, { onSuccess: () => navigate('/users') })
  }

  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Create user" description="Add a new user through the reference RHF/Zod form pattern." />
      <Card>
        <CardContent className="pt-[var(--card-padding)]">
          <UserForm onSubmit={onSubmit} loading={createUser.isPending} />
        </CardContent>
      </Card>
    </div>
  )
}
