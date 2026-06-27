import { densityPresets, type AppDensity } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { SettingOption } from './setting-option'

const densityKeys = Object.keys(densityPresets) as AppDensity[]

export function DensitySwitcher() {
  const density = useAppearance((state) => state.density)
  const setDensity = useAppearance((state) => state.setDensity)

  return (
    <div className="grid grid-cols-3 gap-2">
      {densityKeys.map((key) => (
        <SettingOption
          key={key}
          active={density === key}
          title={densityPresets[key].label}
          preview={
            <div className="flex h-12 flex-col justify-center gap-1">
              {Array.from({ length: key === 'compact' ? 4 : key === 'comfortable' ? 3 : 2 }).map((_, index) => (
                <span key={index} className="h-1.5 rounded bg-[hsl(var(--muted-foreground)/0.36)]" />
              ))}
            </div>
          }
          onClick={() => setDensity(key)}
        />
      ))}
    </div>
  )
}
