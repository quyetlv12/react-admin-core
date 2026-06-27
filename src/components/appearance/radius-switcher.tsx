import { radiusPresets, type AppRadius } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { SettingOption } from './setting-option'

const radiusKeys = Object.keys(radiusPresets) as AppRadius[]

const radiusPreviewClass = {
  sm: 'rounded-md',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
} satisfies Record<AppRadius, string>

export function RadiusSwitcher() {
  const radius = useAppearance((state) => state.radius)
  const setRadius = useAppearance((state) => state.setRadius)

  return (
    <div className="grid grid-cols-4 gap-2">
      {radiusKeys.map((key) => (
        <SettingOption
          key={key}
          active={radius === key}
          title={key.toUpperCase()}
          preview={<div className={`${radiusPreviewClass[key]} h-12 border bg-[hsl(var(--surface))]`} />}
          onClick={() => setRadius(key)}
        />
      ))}
    </div>
  )
}
