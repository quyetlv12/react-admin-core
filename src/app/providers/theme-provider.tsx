import { useEffect, type PropsWithChildren } from 'react'
import { applyTheme, useAppearance } from '@/hooks/use-appearance'

export function ThemeProvider({ children }: PropsWithChildren) {
  const theme = useAppearance((state) => state.theme)

  useEffect(() => {
    applyTheme(theme)
    document.documentElement.classList.add('theme-ready')
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (theme === 'system') {
        applyTheme(theme)
      }
    }

    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [theme])

  return children
}
