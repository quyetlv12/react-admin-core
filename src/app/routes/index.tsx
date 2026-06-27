import { Navigate, Route, Routes } from 'react-router-dom'
import { permissions } from '@/config/permission.config'
import { AdminLayout } from '@/layouts/admin-layout'
import { AuthLayout } from '@/layouts/auth-layout'
import { DashboardPage } from '@/features/dashboard/pages/dashboard-page'
import { ForgotPasswordPage } from '@/features/auth/pages/forgot-password-page'
import { LoginPage } from '@/features/auth/pages/login-page'
import { ProfilePage } from '@/features/profile/pages/profile-page'
import { RegisterPage } from '@/features/auth/pages/register-page'
import { UserCreatePage } from '@/features/users/pages/user-create-page'
import { UserDetailPage } from '@/features/users/pages/user-detail-page'
import { UserEditPage } from '@/features/users/pages/user-edit-page'
import { UsersPage } from '@/features/users/pages/users-page'
import { ActivityLogPage } from '@/pages/activity-log-page'
import { ChartDemoPage } from '@/pages/chart-demo-page'
import { ComponentPreviewPage } from '@/pages/component-preview-page'
import { EmptyStatePage } from '@/pages/empty-state-page'
import { ErrorPage } from '@/pages/error-page'
import { FormDemoPage } from '@/pages/form-demo-page'
import { MaintenancePage } from '@/pages/maintenance-page'
import { NotificationsPage } from '@/pages/notifications-page'
import { SettingsPage } from '@/pages/settings-page'
import { TableDemoPage } from '@/pages/table-demo-page'
import { ProtectedRoute } from './protected-route'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>
      <Route element={<ProtectedRoute permissions={[permissions.dashboardView]} />}>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route element={<ProtectedRoute permissions={[permissions.usersView]} />}>
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/new" element={<UserCreatePage />} />
            <Route path="/users/:id" element={<UserDetailPage />} />
            <Route path="/users/:id/edit" element={<UserEditPage />} />
          </Route>
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/activity" element={<ActivityLogPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/empty-state" element={<EmptyStatePage />} />
          <Route path="/demos/tables" element={<TableDemoPage />} />
          <Route path="/demos/forms" element={<FormDemoPage />} />
          <Route path="/demos/charts" element={<ChartDemoPage />} />
          <Route path="/components" element={<ComponentPreviewPage />} />
          <Route path="/errors/403" element={<ErrorPage code="403" title="Access denied" description="You do not have permission to view this resource." />} />
          <Route path="/errors/500" element={<ErrorPage code="500" title="Server error" description="Something failed while processing the request." />} />
        </Route>
      </Route>
      <Route path="/errors/404" element={<ErrorPage code="404" title="Page not found" description="The route you requested does not exist." />} />
      <Route path="*" element={<Navigate to="/errors/404" replace />} />
    </Routes>
  )
}
