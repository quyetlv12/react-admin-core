import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function ErrorPage({ code, title, description }: { code: '403' | '404' | '500'; title: string; description: string }) {
  return (
    <div className="grid min-h-[70svh] place-items-center">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold text-[hsl(var(--muted-foreground))]">{code}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{description}</p>
        <Button asChild className="mt-6"><Link to="/">Back to dashboard</Link></Button>
      </div>
    </div>
  )
}
