import { BarChartCard } from '@/components/chart/bar-chart-card'
import { LineChartCard } from '@/components/chart/line-chart-card'
import { PieChartCard } from '@/components/chart/pie-chart-card'
import { PageHeader } from '@/components/common/page-header'

const data = [
  { name: 'Jan', value: 12 },
  { name: 'Feb', value: 18 },
  { name: 'Mar', value: 24 },
]

export function ChartDemoPage() {
  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Chart demo" description="Recharts wrapped in reusable chart cards." />
      <div className="grid gap-[var(--layout-gap)] xl:grid-cols-3">
        <LineChartCard title="Line" data={data} />
        <BarChartCard title="Bar" data={data} />
        <PieChartCard title="Pie" data={data} />
      </div>
    </div>
  )
}
