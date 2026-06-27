import { Bell, CheckCircle2, LogOut, Menu, Monitor, Moon, Sun } from 'lucide-react'
import { useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppearanceSettings } from '@/components/appearance/appearance-settings'
import { AppLogo } from '@/components/common/app-logo'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import type { HeaderMode } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { clearSession, ensureDemoSession } from '@/lib/auth'
import { cn } from '@/lib/utils'

type HeaderProps = {
  onMenuClick: () => void
  menuSlot?: ReactNode
  showLogo?: boolean
  mode?: HeaderMode
}

export function Header({ onMenuClick, menuSlot, showLogo, mode = 'fixed' }: HeaderProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const theme = useAppearance((state) => state.theme)
  const setTheme = useAppearance((state) => state.setTheme)
  const session = ensureDemoSession()

  const breadcrumbs = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean)
    return ['Home', ...parts.map((part) => part.replace(/-/g, ' '))]
  }, [location.pathname])

  function logout() {
    clearSession()
    navigate('/login')
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light')
  }

  const ThemeIcon = theme === 'system' ? Monitor : theme === 'dark' ? Moon : Sun

  return (
    <header
      className={cn(
        'z-30 flex h-16 shrink-0 items-center gap-3 border-b bg-[hsl(var(--header)/0.86)] px-4 text-[hsl(var(--header-foreground))] backdrop-blur-md',
        mode === 'fixed' ? 'sticky top-0' : 'relative',
      )}
    >
      <Button variant="ghost" size="icon" className={menuSlot ? 'lg:hidden' : 'lg:hidden'} onClick={onMenuClick} aria-label="Open sidebar">
        <Menu className="h-5 w-5" />
      </Button>
      {showLogo ? <div className="mr-2 hidden lg:block"><AppLogo /></div> : null}
      {menuSlot}
      <div className="min-w-0 flex-1">
        <Breadcrumb items={breadcrumbs.map((item, index) => ({ label: item, href: index === 0 ? '/' : undefined }))} />
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          {['Build finished', 'New user invited', 'Maintenance window planned'].map((item) => (
            <DropdownMenuItem key={item}>
              <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))]" />
              {item}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
        <ThemeIcon className="h-5 w-5" />
      </Button>
      <AppearanceSettings />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" className="flex items-center gap-2 rounded-xl p-1 transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))]">
            <Avatar>
              <AvatarImage src={session.user.avatarUrl} alt={session.user.name} />
              <AvatarFallback>{session.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="hidden text-left text-sm font-bold md:block">{session.user.name}</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => navigate('/profile')}>
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate('/profile?tab=security')}>
            Change password
          </DropdownMenuItem>
          <DropdownMenuItem onClick={logout}>
            <LogOut className="h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
