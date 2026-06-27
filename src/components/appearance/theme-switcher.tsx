import { Monitor, Moon, Sun } from 'lucide-react'
import type { AppTheme } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { SettingOption } from './setting-option'

const themes: Array<{ value: AppTheme; title: string; icon: typeof Sun }> = [
  { value: 'light', title: 'Light', icon: Sun },
  { value: 'dark', title: 'Dark', icon: Moon },
  { value: 'system', title: 'System', icon: Monitor },
]

export function ThemeSwitcher() {
  const theme = useAppearance((state) => state.theme)
  const setTheme = useAppearance((state) => state.setTheme)

  return (
    <div className="grid grid-cols-3 gap-2">
      {themes.map((item) => {
        const Icon = item.icon
        return (
          <SettingOption
            key={item.value}
            active={theme === item.value}
            title={item.title}
            preview={
              <div className="flex h-12 items-center">
                <Icon className="h-5 w-5 text-[hsl(var(--muted-foreground))]" />
              </div>
            }
            onClick={() => setTheme(item.value)}
          />
        )
      })}
    </div>
  )
}
