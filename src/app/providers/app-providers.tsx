import { Toaster } from 'sonner'
import type { PropsWithChildren } from 'react'
import { AppearanceEffects } from '@/components/appearance/appearance-effects'
import { ConfirmProvider } from '@/components/common/confirm-dialog'
import { QueryProvider } from './query-provider'
import { ThemeProvider } from './theme-provider'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryProvider>
      <ConfirmProvider>
        <ThemeProvider>
          <AppearanceEffects />
          <div className="min-h-svh">{children}</div>
          <Toaster
            richColors
            closeButton
            position="top-right"
            duration={3200}
            toastOptions={{
              className: 'transition-all duration-200 ease-out',
            }}
          />
        </ThemeProvider>
      </ConfirmProvider>
    </QueryProvider>
  )
}
