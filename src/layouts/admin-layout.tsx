import { useAppearance } from '@/hooks/use-appearance'
import { HorizontalLayout } from './horizontal-layout'
import { VerticalLayout } from './vertical-layout'

export function AdminLayout() {
  const layout = useAppearance((state) => state.layout)
  return layout === 'horizontal' ? <HorizontalLayout /> : <VerticalLayout />
}
