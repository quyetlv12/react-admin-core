import type { AppLayout } from '@/config/appearance.config'
import { useAppearance } from '@/hooks/use-appearance'
import { SettingOption } from './setting-option'

function LayoutPreview({ layout }: { layout: AppLayout }) {
  if (layout === 'horizontal') {
    return (
      <div className="h-12 rounded-lg border bg-[hsl(var(--surface))] p-1">
        <div className="mb-1 h-2 rounded bg-[hsl(var(--muted-foreground)/0.36)]" />
        <div className="grid h-7 grid-cols-3 gap-1">
          <div className="rounded bg-[hsl(var(--card))]" />
          <div className="rounded bg-[hsl(var(--card))]" />
          <div className="rounded bg-[hsl(var(--card))]" />
        </div>
      </div>
    )
  }

  return (
    <div className="grid h-12 grid-cols-[1fr_2fr] gap-1 rounded-lg border bg-[hsl(var(--surface))] p-1">
      <div className="rounded bg-[hsl(var(--muted-foreground)/0.36)]" />
      <div className="grid gap-1">
        <div className="rounded bg-[hsl(var(--card))]" />
        <div className="rounded bg-[hsl(var(--card))]" />
      </div>
    </div>
  )
}

export function LayoutSwitcher() {
  const layout = useAppearance((state) => state.layout)
  const setLayout = useAppearance((state) => state.setLayout)

  return (
    <div className="grid grid-cols-2 gap-2">
      <SettingOption
        active={layout === 'vertical'}
        title="Vertical"
        description="Sidebar left"
        preview={<LayoutPreview layout="vertical" />}
        onClick={() => setLayout('vertical')}
      />
      <SettingOption
        active={layout === 'horizontal'}
        title="Horizontal"
        description="Menu in header"
        preview={<LayoutPreview layout="horizontal" />}
        onClick={() => setLayout('horizontal')}
      />
    </div>
  )
}
