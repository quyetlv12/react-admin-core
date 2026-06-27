import { motion } from 'motion/react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PageMotion } from '@/components/motion/page-motion'
import { motionTransition } from '@/config/animation.config'
import { useAppearance } from '@/hooks/use-appearance'
import { cn } from '@/lib/utils'
import { Header } from './header'
import { MobileMenuSheet } from './mobile-menu-sheet'
import { Sidebar } from './sidebar'

const sidebarWidthClass = {
  expanded: 'w-72',
  collapsed: 'w-56',
  icon: 'w-20',
}

const contentOffsetClass = {
  expanded: 'lg:pl-72',
  collapsed: 'lg:pl-56',
  icon: 'lg:pl-20',
}

export function VerticalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const sidebarMode = useAppearance((state) => state.sidebarMode)
  const headerMode = useAppearance((state) => state.headerMode)

  const desktopSidebar = (
    <motion.div
      layout
      transition={motionTransition}
      className={cn('fixed inset-y-0 left-0 z-40 hidden overflow-hidden lg:block', sidebarWidthClass[sidebarMode])}
    >
      <Sidebar mode={sidebarMode} />
    </motion.div>
  )

  const content = (
    <div className="p-[var(--page-padding)]">
      <PageMotion motionKey={location.pathname}>
      <Outlet />
      </PageMotion>
    </div>
  )

  return (
    <main className="h-svh w-full max-w-full overflow-hidden bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      {desktopSidebar}
      <div className={cn('flex h-full min-w-0 flex-col', contentOffsetClass[sidebarMode])}>
        {headerMode === 'fixed' ? (
          <>
            <Header mode={headerMode} onMenuClick={() => setSidebarOpen(true)} />
            <div className="min-h-0 flex-1 overflow-y-auto">{content}</div>
          </>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto">
            <Header mode={headerMode} onMenuClick={() => setSidebarOpen(true)} />
            {content}
          </div>
        )}
      </div>
      <MobileMenuSheet open={sidebarOpen} onOpenChange={setSidebarOpen} />
    </main>
  )
}
