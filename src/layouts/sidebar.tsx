import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { motionTransition } from '@/config/animation.config'
import { AppLogo } from '@/components/common/app-logo'
import { menuConfig } from '@/config/menu.config'
import type { SidebarMode } from '@/config/appearance.config'
import { usePermission } from '@/hooks/use-permission'
import { useAppearance } from '@/hooks/use-appearance'
import { cn } from '@/lib/utils'

export function Sidebar({ onNavigate, mode }: { onNavigate?: () => void; mode?: SidebarMode }) {
  const location = useLocation()
  const { can } = usePermission()
  const storeMode = useAppearance((state) => state.sidebarMode)
  const sidebarMode = mode ?? storeMode
  const compact = sidebarMode === 'icon'

  return (
    <aside className="flex h-full flex-col border-r bg-[hsl(var(--sidebar))] p-4 text-[hsl(var(--sidebar-foreground))]">
      <div className="px-1 pb-8 pt-2">
        <AppLogo compact={compact} />
      </div>
      <nav className="space-y-1">
        {menuConfig.filter((item) => can(item.permission)).map((item) => {
          const active = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
          return (
            <div key={item.title}>
              <Link
                to={item.href}
                onClick={onNavigate}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[hsl(var(--muted-foreground))] transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]',
                  active && 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))]',
                  compact && 'justify-center px-2',
                )}
                title={compact ? item.title : undefined}
              >
                <item.icon className="h-4 w-4" />
                <AnimatePresence initial={false}>
                  {!compact ? (
                    <motion.span
                      key="label"
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -4 }}
                      transition={motionTransition}
                      className="flex-1 whitespace-nowrap"
                    >
                      {item.title}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
                <AnimatePresence initial={false}>
                  {item.children && !compact ? (
                    <motion.span
                      key="chevron"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={motionTransition}
                    >
                      <ChevronDown className="h-4 w-4 opacity-60" />
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </Link>
              {item.children && active && !compact ? (
                <div className="ml-8 mt-1 space-y-1 border-l pl-3">
                  {item.children.map((child) => (
                    <Link key={child.title} to={child.href} onClick={onNavigate} className="block rounded-lg px-2 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]">
                      {child.title}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          )
        })}
      </nav>
      {!compact ? <div className="mt-auto rounded-[var(--radius)] border bg-[hsl(var(--surface))] p-3 text-xs text-[hsl(var(--muted-foreground))]">
        Workflow rules live in <span className="font-semibold text-[hsl(var(--foreground))]">.agent/rules</span>.
      </div> : null}
    </aside>
  )
}
