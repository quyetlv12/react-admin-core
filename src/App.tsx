import { AppProviders } from '@/app/providers/app-providers'
import { RouterProvider } from '@/app/providers/router-provider'

export default function App() {
  return (
    <AppProviders>
      <RouterProvider />
    </AppProviders>
  )
}
