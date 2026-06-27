import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import type { HeaderMode, SidebarMode } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { ColorPicker } from './color-picker'
import { DensitySwitcher } from './density-switcher'
import { LayoutSwitcher } from './layout-switcher'
import { RadiusSwitcher } from './radius-switcher'
import { SettingOption } from './setting-option'
import { ThemeSwitcher } from './theme-switcher'

function SettingsSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  )
}

const sidebarModes: Array<{ value: SidebarMode; title: string; description: string }> = [
  { value: 'expanded', title: 'Expanded', description: 'Full navigation' },
  { value: 'collapsed', title: 'Collapsed', description: 'Narrow labels' },
  { value: 'icon', title: 'Icon', description: 'Icons only' },
]

const headerModes: Array<{ value: HeaderMode; title: string; description: string }> = [
  { value: 'fixed', title: 'Fixed', description: 'Always visible' },
  { value: 'static', title: 'Static', description: 'Scrolls away' },
]

export function AppearanceSettings() {
  const sidebarMode = useAppearance((state) => state.sidebarMode)
  const setSidebarMode = useAppearance((state) => state.setSidebarMode)
  const headerMode = useAppearance((state) => state.headerMode)
  const setHeaderMode = useAppearance((state) => state.setHeaderMode)
  const resetAppearance = useAppearance((state) => state.resetAppearance)

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Appearance settings">
          <SlidersHorizontal className="h-5 w-5" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className="w-[min(100vw,28rem)] overflow-y-auto p-6" side="right">
        <DrawerHeader className="mb-6">
          <DrawerTitle>AppearanceSettings</DrawerTitle>
          <DrawerDescription>Customize admin layout, theme, color, radius, and density in realtime.</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-6">
          <SettingsSection title="Theme">
            <ThemeSwitcher />
          </SettingsSection>
          <SettingsSection title="Primary Color">
            <ColorPicker />
          </SettingsSection>
          <SettingsSection title="Layout">
            <LayoutSwitcher />
          </SettingsSection>
          <SettingsSection title="Sidebar">
            <div className="grid grid-cols-3 gap-2">
              {sidebarModes.map((mode) => (
                <SettingOption
                  key={mode.value}
                  active={sidebarMode === mode.value}
                  title={mode.title}
                  description={mode.description}
                  onClick={() => setSidebarMode(mode.value)}
                />
              ))}
            </div>
          </SettingsSection>
          <SettingsSection title="Header">
            <div className="grid grid-cols-2 gap-2">
              {headerModes.map((mode) => (
                <SettingOption
                  key={mode.value}
                  active={headerMode === mode.value}
                  title={mode.title}
                  description={mode.description}
                  onClick={() => setHeaderMode(mode.value)}
                />
              ))}
            </div>
          </SettingsSection>
          <SettingsSection title="Radius">
            <RadiusSwitcher />
          </SettingsSection>
          <SettingsSection title="Density">
            <DensitySwitcher />
          </SettingsSection>
          <Button variant="outline" onClick={resetAppearance}>
            <RotateCcw className="h-4 w-4" />
            Reset default
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
