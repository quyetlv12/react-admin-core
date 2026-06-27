import { Link } from 'react-router-dom'

export function Breadcrumb({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav className="flex min-w-0 items-center text-sm text-[hsl(var(--muted-foreground))]">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="capitalize">
          {item.href ? <Link to={item.href} className="hover:text-[hsl(var(--foreground))]">{item.label}</Link> : item.label}
          {index < items.length - 1 ? <span className="mx-2">/</span> : null}
        </span>
      ))}
    </nav>
  )
}
