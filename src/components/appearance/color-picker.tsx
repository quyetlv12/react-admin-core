import { Check } from 'lucide-react'
import { colorPresets, type AppPrimaryColor } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { cn } from '@/lib/utils'

const colorKeys = Object.keys(colorPresets) as AppPrimaryColor[]

export function ColorPicker() {
  const primaryColor = useAppearance((state) => state.primaryColor)
  const setPrimaryColor = useAppearance((state) => state.setPrimaryColor)

  return (
    <div className="grid grid-cols-3 gap-2">
      {colorKeys.map((color) => {
        const preset = colorPresets[color]
        const active = primaryColor === color
        return (
          <button
            type="button"
            key={color}
            onClick={() => setPrimaryColor(color)}
            className={cn(
              'flex items-center gap-2 rounded-[calc(var(--radius)_-_0.25rem)] border bg-[hsl(var(--card))] p-2 text-sm font-medium transition-all duration-200 ease-out hover:bg-[hsl(var(--accent))]',
              active && 'border-[hsl(var(--primary))] ring-2 ring-[hsl(var(--primary)/0.12)]',
            )}
          >
            <span data-color={color} className="color-swatch flex h-6 w-6 items-center justify-center rounded-full">
              {active ? <Check className="h-3.5 w-3.5" /> : null}
            </span>
            {preset.label}
          </button>
        )
      })}
    </div>
  )
}
