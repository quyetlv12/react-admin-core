import { Link, useLocation } from 'react-router-dom'
import { menuConfig } from '@/config/menu.config'
import { usePermission } from '@/hooks/use-permission'
import { cn } from '@/lib/utils'

export function HorizontalMenu({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation()
  const { can } = usePermission()

  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {menuConfig.filter((item) => can(item.permission)).map((item) => {
        const active = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
        return (
          <Link
            key={item.title}
            to={item.href}
            onClick={onNavigate}
            className={cn(
              'inline-flex h-9 items-center gap-2 rounded-[calc(var(--radius)_-_0.5rem)] px-3 text-sm font-medium text-[hsl(var(--muted-foreground))] transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]',
              active && 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))]',
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        )
      })}
    </nav>
  )
}
