import {
  BarChart3,
  Bell,
  ClipboardList,
  Component,
  FileText,
  LayoutDashboard,
  Table2,
  Settings,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import type { Permission } from './permission.config'
import { permissions } from './permission.config'

export type MenuItem = {
  title: string
  href: string
  icon: typeof LayoutDashboard
  permission?: Permission
  children?: Array<Omit<MenuItem, 'icon' | 'children'>>
}

export const menuConfig: MenuItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    permission: permissions.dashboardView,
  },
  {
    title: 'Users',
    href: '/users',
    icon: UsersRound,
    permission: permissions.usersView,
  },
  {
    title: 'Analytics',
    href: '/demos/charts',
    icon: BarChart3,
    permission: permissions.dashboardView,
    children: [
      { title: 'Charts', href: '/demos/charts' },
      { title: 'Tables', href: '/demos/tables' },
    ],
  },
  {
    title: 'Security',
    href: '/errors/403',
    icon: ShieldCheck,
    permission: permissions.usersView,
  },
  {
    title: 'Activity',
    href: '/activity',
    icon: ClipboardList,
    permission: permissions.dashboardView,
  },
  {
    title: 'Notifications',
    href: '/notifications',
    icon: Bell,
    permission: permissions.dashboardView,
  },
  {
    title: 'Forms',
    href: '/demos/forms',
    icon: FileText,
    permission: permissions.dashboardView,
  },
  {
    title: 'Tables',
    href: '/demos/tables',
    icon: Table2,
    permission: permissions.dashboardView,
  },
  {
    title: 'Components',
    href: '/components',
    icon: Component,
    permission: permissions.dashboardView,
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    permission: permissions.dashboardView,
  },
]
