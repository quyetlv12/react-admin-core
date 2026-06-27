import { AppearanceSettings } from '@/components/appearance/appearance-settings'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export function SettingsPage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Settings" description="Workspace-level controls for profile, appearance, notifications, and security." action={<AppearanceSettings />} />
      <div className="grid gap-[var(--layout-gap)] lg:grid-cols-2">
        {['General', 'Security', 'Integrations', 'Billing'].map((item) => (
          <Card key={item}>
            <CardHeader>
              <CardTitle>{item}</CardTitle>
              <CardDescription>Core admin settings section.</CardDescription>
            </CardHeader>
            <CardContent>
              <Separator />
              <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">Use this section as a base for production settings screens.</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
