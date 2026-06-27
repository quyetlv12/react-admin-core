import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ErrorState } from '@/components/common/error-state'
import { LoadingScreen } from '@/components/common/loading-screen'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useConfirm } from '@/hooks/use-confirm'
import { AccountInfoCard } from '../components/account-info-card'
import { ChangePasswordForm } from '../components/change-password-form'
import { ProfileForm } from '../components/profile-form'
import { SecurityCard } from '../components/security-card'
import { useChangePassword } from '../hooks/use-change-password'
import { useLogoutAllDevices, useProfile, useUploadAvatar } from '../hooks/use-profile'
import { useUpdateProfile } from '../hooks/use-update-profile'

export function ProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get('tab') === 'security' ? 'security' : 'personal'
  const profile = useProfile()
  const updateProfile = useUpdateProfile()
  const changePassword = useChangePassword()
  const uploadAvatar = useUploadAvatar()
  const logoutAllDevices = useLogoutAllDevices()
  const confirm = useConfirm()

  const pageDescription = useMemo(
    () => tab === 'security' ? 'Manage password, sessions, and account security.' : 'Manage your identity, contact details, and account context.',
    [tab],
  )

  async function onLogoutAllDevices() {
    const ok = await confirm({
      title: 'Logout all other devices?',
      description: 'This will sign out other active sessions. Your current session remains active.',
      confirmText: 'Logout devices',
      variant: 'destructive',
    })
    if (ok) logoutAllDevices.mutate()
  }

  if (profile.isLoading) return <LoadingScreen label="Loading profile" />
  if (profile.isError || !profile.data) {
    return <ErrorState message="Unable to load profile." onRetry={() => profile.refetch()} />
  }

  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Profile" description={pageDescription} />
      <Tabs
        value={tab}
        onValueChange={(value) => setSearchParams(value === 'security' ? { tab: 'security' } : {})}
      >
        <TabsList>
          <TabsTrigger value="personal">Thông tin cá nhân</TabsTrigger>
          <TabsTrigger value="security">Bảo mật</TabsTrigger>
        </TabsList>
        <TabsContent value="personal">
          <div className="grid gap-[var(--layout-gap)] lg:grid-cols-[22rem_1fr]">
            <AccountInfoCard
              profile={profile.data}
              avatarLoading={uploadAvatar.isPending}
              onAvatarUpload={(file) => uploadAvatar.mutate({ file })}
            />
            <Card>
              <CardHeader>
                <CardTitle>Thông tin cá nhân</CardTitle>
              </CardHeader>
              <CardContent>
                <ProfileForm
                  profile={profile.data}
                  loading={updateProfile.isPending}
                  onSubmit={(values) => updateProfile.mutate(values)}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="security">
          <div className="grid gap-[var(--layout-gap)] lg:grid-cols-[22rem_1fr]">
            <SecurityCard
              profile={profile.data}
              loading={logoutAllDevices.isPending}
              onLogoutAllDevices={onLogoutAllDevices}
            />
            <Card>
              <CardHeader>
                <CardTitle>Change password</CardTitle>
              </CardHeader>
              <CardContent>
                <ChangePasswordForm
                  loading={changePassword.isPending}
                  onSubmit={(values, reset) => changePassword.mutate(values, { onSuccess: reset })}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
