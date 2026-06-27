export type AppLayout = 'vertical' | 'horizontal'
export type AppTheme = 'light' | 'dark' | 'system'
export type SidebarMode = 'expanded' | 'collapsed' | 'icon'
export type HeaderMode = 'fixed' | 'static'
export type AppRadius = 'sm' | 'md' | 'lg' | 'xl'
export type AppDensity = 'compact' | 'comfortable' | 'spacious'
export type AppPrimaryColor = 'blue' | 'violet' | 'emerald' | 'rose' | 'orange' | 'slate'

export type AppearanceConfig = {
  theme: AppTheme
  primaryColor: AppPrimaryColor
  layout: AppLayout
  sidebarMode: SidebarMode
  headerMode: HeaderMode
  radius: AppRadius
  density: AppDensity
}

export const appearanceStorageKey = 'admin-core-appearance'

export const defaultAppearance: AppearanceConfig = {
  theme: 'system',
  primaryColor: 'slate',
  layout: 'vertical',
  sidebarMode: 'expanded',
  headerMode: 'fixed',
  radius: 'xl',
  density: 'comfortable',
}

export const colorPresets = {
  blue: {
    label: 'Blue',
    primary: '221.2 83.2% 53.3%',
    primaryForeground: '210 40% 98%',
  },
  violet: {
    label: 'Violet',
    primary: '262.1 83.3% 57.8%',
    primaryForeground: '210 40% 98%',
  },
  emerald: {
    label: 'Emerald',
    primary: '142.1 76.2% 36.3%',
    primaryForeground: '355.7 100% 97.3%',
  },
  rose: {
    label: 'Rose',
    primary: '346.8 77.2% 49.8%',
    primaryForeground: '355.7 100% 97.3%',
  },
  orange: {
    label: 'Orange',
    primary: '24.6 95% 53.1%',
    primaryForeground: '60 9.1% 97.8%',
  },
  slate: {
    label: 'Slate',
    primary: '240 5.9% 10%',
    primaryForeground: '0 0% 98%',
  },
} satisfies Record<AppPrimaryColor, { label: string; primary: string; primaryForeground: string }>

export const radiusPresets = {
  sm: { label: 'Small', value: '0.5rem' },
  md: { label: 'Medium', value: '0.75rem' },
  lg: { label: 'Large', value: '1rem' },
  xl: { label: 'Extra large', value: '1.25rem' },
} satisfies Record<AppRadius, { label: string; value: string }>

export const densityPresets = {
  compact: {
    label: 'Compact',
    controlHeight: '2.25rem',
    controlPaddingX: '0.75rem',
    cardPadding: '1rem',
    pagePadding: '1rem',
    gap: '0.75rem',
  },
  comfortable: {
    label: 'Comfortable',
    controlHeight: '2.5rem',
    controlPaddingX: '1rem',
    cardPadding: '1.25rem',
    pagePadding: '2rem',
    gap: '1rem',
  },
  spacious: {
    label: 'Spacious',
    controlHeight: '2.75rem',
    controlPaddingX: '1.125rem',
    cardPadding: '1.5rem',
    pagePadding: '2.5rem',
    gap: '1.25rem',
  },
} satisfies Record<
  AppDensity,
  {
    label: string
    controlHeight: string
    controlPaddingX: string
    cardPadding: string
    pagePadding: string
    gap: string
  }
>

export const sidebarWidths = {
  expanded: '18rem',
  collapsed: '14rem',
  icon: '5rem',
} satisfies Record<SidebarMode, string>
