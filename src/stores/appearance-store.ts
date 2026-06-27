import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { toast } from 'sonner'
import {
  appearanceStorageKey,
  colorPresets,
  defaultAppearance,
  densityPresets,
  radiusPresets,
  type AppDensity,
  type AppLayout,
  type AppPrimaryColor,
  type AppRadius,
  type AppTheme,
  type AppearanceConfig,
  type HeaderMode,
  type SidebarMode,
} from '@/config/appearance.config'

export type ThemeMode = AppTheme
export type ResolvedTheme = Exclude<AppTheme, 'system'>

export interface AppearanceState extends AppearanceConfig {
  setTheme: (theme: AppTheme) => void
  setPrimaryColor: (color: AppPrimaryColor) => void
  setLayout: (layout: AppLayout) => void
  setSidebarMode: (mode: SidebarMode) => void
  setHeaderMode: (mode: HeaderMode) => void
  setRadius: (radius: AppRadius) => void
  setDensity: (density: AppDensity) => void
  resetAppearance: () => void
}

function getSystemTheme() {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getResolvedTheme(theme: AppTheme): ResolvedTheme {
  return theme === 'system' ? getSystemTheme() : theme
}

export function applyTheme(theme: AppTheme) {
  if (typeof document === 'undefined') return

  const resolvedTheme = getResolvedTheme(theme)
  const root = document.documentElement

  root.classList.remove('light', 'dark')
  root.classList.add(resolvedTheme)
  root.dataset.theme = resolvedTheme
  root.dataset.themeMode = theme
}

export function applyAppearance(config: AppearanceConfig) {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const color = colorPresets[config.primaryColor]
  const density = densityPresets[config.density]
  const radius = radiusPresets[config.radius]

  applyTheme(config.theme)
  root.dataset.density = config.density
  root.style.setProperty('--primary', color.primary)
  root.style.setProperty('--primary-foreground', color.primaryForeground)
  root.style.setProperty('--ring', color.primary)
  root.style.setProperty('--radius', radius.value)
  root.style.setProperty('--control-height', density.controlHeight)
  root.style.setProperty('--control-px', density.controlPaddingX)
  root.style.setProperty('--card-padding', density.cardPadding)
  root.style.setProperty('--page-padding', density.pagePadding)
  root.style.setProperty('--layout-gap', density.gap)
}

function notify(message: string) {
  if (typeof window !== 'undefined') {
    toast.success(message)
  }
}

function setAndApply(
  set: (partial: Partial<AppearanceConfig>) => void,
  get: () => AppearanceState,
  partial: Partial<AppearanceConfig>,
  message: string,
) {
  const next = { ...get(), ...partial }
  set(partial)
  applyAppearance(next)
  notify(message)
}

export const useAppearanceStore = create<AppearanceState>()(
  persist(
    (set, get) => ({
      ...defaultAppearance,
      setTheme: (theme) => setAndApply(set, get, { theme }, 'Theme updated'),
      setPrimaryColor: (primaryColor) => setAndApply(set, get, { primaryColor }, 'Primary color updated'),
      setLayout: (layout) => setAndApply(set, get, { layout }, 'Layout updated'),
      setSidebarMode: (sidebarMode) => setAndApply(set, get, { sidebarMode }, 'Sidebar updated'),
      setHeaderMode: (headerMode) => setAndApply(set, get, { headerMode }, 'Header updated'),
      setRadius: (radius) => setAndApply(set, get, { radius }, 'Radius updated'),
      setDensity: (density) => setAndApply(set, get, { density }, 'Density updated'),
      resetAppearance: () => {
        set(defaultAppearance)
        applyAppearance(defaultAppearance)
        notify('Appearance reset')
      },
    }),
    {
      name: appearanceStorageKey,
      partialize: (state) => ({
        theme: state.theme,
        primaryColor: state.primaryColor,
        layout: state.layout,
        sidebarMode: state.sidebarMode,
        headerMode: state.headerMode,
        radius: state.radius,
        density: state.density,
      }),
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<AppearanceConfig>),
      }),
      onRehydrateStorage: () => (state) => {
        applyAppearance(state ?? defaultAppearance)
      },
    },
  ),
)

if (typeof window !== 'undefined') {
  applyAppearance({ ...defaultAppearance, ...useAppearanceStore.getState() })
}
