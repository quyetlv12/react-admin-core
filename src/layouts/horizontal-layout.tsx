import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PageMotion } from '@/components/motion/page-motion'
import { useAppearance } from '@/hooks/use-appearance'
import { Header } from './header'
import { HorizontalMenu } from './horizontal-menu'
import { MobileMenuSheet } from './mobile-menu-sheet'

export function HorizontalLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const headerMode = useAppearance((state) => state.headerMode)
  const header = (
    <Header
      mode={headerMode}
      onMenuClick={() => setMenuOpen(true)}
      showLogo
      menuSlot={<HorizontalMenu />}
    />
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
      {headerMode === 'fixed' ? (
        <div className="flex h-full flex-col">
          {header}
          <div className="min-h-0 flex-1 overflow-y-auto">{content}</div>
        </div>
      ) : (
        <div className="h-full overflow-y-auto">
          {header}
          {content}
        </div>
      )}
      <MobileMenuSheet open={menuOpen} onOpenChange={setMenuOpen} />
    </main>
  )
}
