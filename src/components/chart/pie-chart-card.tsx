import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ChartCard } from './chart-card'

type PiePoint = {
  name: string
  value: number
}

const colors = ['#18181b', '#71717a', '#10b981']

export function PieChartCard({ title, description, data }: { title: string; description?: string; data: PiePoint[] }) {
  return (
    <ChartCard title={title} description={description}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={52} outerRadius={88} paddingAngle={4}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid hsl(var(--border))',
                boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}
