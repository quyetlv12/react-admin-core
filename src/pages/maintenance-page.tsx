import { Wrench } from 'lucide-react'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent } from '@/components/ui/card'

export function MaintenancePage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Maintenance" description="System maintenance state page." />
      <Card>
        <CardContent className="grid min-h-72 place-items-center pt-[var(--card-padding)] text-center">
          <div>
            <Wrench className="mx-auto h-10 w-10 text-[hsl(var(--muted-foreground))]" />
            <h2 className="mt-4 text-xl font-semibold">Scheduled maintenance</h2>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Admin services are temporarily unavailable.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
