import { useEffect, useMemo } from 'react'
import { applyAppearance, useAppearance } from '@/hooks/use-appearance'

export function AppearanceEffects() {
  const theme = useAppearance((state) => state.theme)
  const primaryColor = useAppearance((state) => state.primaryColor)
  const layout = useAppearance((state) => state.layout)
  const sidebarMode = useAppearance((state) => state.sidebarMode)
  const headerMode = useAppearance((state) => state.headerMode)
  const radius = useAppearance((state) => state.radius)
  const density = useAppearance((state) => state.density)
  const appearance = useMemo(
    () => ({ theme, primaryColor, layout, sidebarMode, headerMode, radius, density }),
    [theme, primaryColor, layout, sidebarMode, headerMode, radius, density],
  )

  useEffect(() => {
    applyAppearance(appearance)
  }, [appearance])

  return null
}
