import { AppearanceSettings } from '@/components/appearance/appearance-settings'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function ComponentPreviewPage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Component preview" description="Core UI primitives and app wrappers." />
      <Card>
        <CardHeader><CardTitle>Primitives</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Button>Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <AppearanceSettings />
          </div>
          <Input placeholder="Input" />
          <div className="flex gap-2"><Badge>Badge</Badge><Badge className="border-[hsl(var(--success)/0.22)] bg-[hsl(var(--success-muted))] text-[hsl(var(--success-foreground))]">Success</Badge></div>
          <Skeleton className="h-10 w-full" />
          <Tabs defaultValue="one">
            <TabsList><TabsTrigger value="one">One</TabsTrigger><TabsTrigger value="two">Two</TabsTrigger></TabsList>
            <TabsContent value="one">First tab content</TabsContent>
            <TabsContent value="two">Second tab content</TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
