import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ErrorState({ title = 'Something went wrong', message, onRetry }: { title?: string; message?: string; onRetry?: () => void }) {
  return (
    <div className="grid min-h-56 place-items-center rounded-2xl border border-[hsl(var(--destructive)/0.24)] bg-[hsl(var(--card))] p-8 text-center shadow-sm">
      <div className="max-w-sm space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--destructive)/0.12)] text-[hsl(var(--destructive))]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-base font-bold">{title}</h3>
          {message ? <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">{message}</p> : null}
        </div>
        {onRetry ? <Button variant="outline" onClick={onRetry}>Retry</Button> : null}
      </div>
    </div>
  )
}
