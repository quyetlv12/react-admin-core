import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Activity, ArrowRight, Banknote, CheckCircle2, ShieldCheck, UsersRound, Workflow } from 'lucide-react'
import { BarChartCard } from '@/components/chart/bar-chart-card'
import { LineChartCard } from '@/components/chart/line-chart-card'
import { PieChartCard } from '@/components/chart/pie-chart-card'
import { PageHeader } from '@/components/common/page-header'
import { StaggerItem, StaggerList } from '@/components/motion/stagger-list'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { StatCard } from '../components/stat-card'
import { ActivityList } from '../components/activity-list'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const revenue = [
  { name: 'Jan', value: 42 },
  { name: 'Feb', value: 58 },
  { name: 'Mar', value: 64 },
  { name: 'Apr', value: 73 },
  { name: 'May', value: 91 },
  { name: 'Jun', value: 108 },
]

const growth = [
  { name: 'Mon', value: 80 },
  { name: 'Tue', value: 112 },
  { name: 'Wed', value: 96 },
  { name: 'Thu', value: 143 },
  { name: 'Fri', value: 158 },
]

const roles = [
  { name: 'Admin', value: 18 },
  { name: 'Manager', value: 34 },
  { name: 'Viewer', value: 48 },
]

export function DashboardPage() {
  const scope = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return

      gsap.from('.dashboard-reveal', {
        y: 8,
        opacity: 0,
        duration: 0.3,
        stagger: 0.04,
        ease: 'power3.out',
      })

      gsap.utils.toArray<HTMLElement>('.insight-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 80 + index * 18, scale: 0.94, opacity: 0.55 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              end: 'top 46%',
              scrub: true,
            },
          },
        )
      })

      ScrollTrigger.create({
        trigger: '.ops-section',
        start: 'top top+=88',
        end: 'bottom bottom',
        pin: '.ops-pin',
        pinSpacing: false,
      })
    },
    { scope, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <div ref={scope} className="space-y-8">
      <section className="dashboard-reveal rounded-2xl border bg-[hsl(var(--card))] p-6 shadow-sm md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-end">
          <div>
            <h1 className="max-w-6xl text-[clamp(2.25rem,4vw,4.5rem)] font-semibold leading-[1.04] tracking-tight">
              Admin command center.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              Clean layout, guarded routes, API/query layer, CRUD primitives, confirm flow, toast, and reusable UI for SaaS operations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/users">Open CRUD module<ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#workflow">View workflow</a>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border bg-[hsl(var(--surface))] p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">System readiness</p>
              <CheckCircle2 className="h-5 w-5 text-[hsl(var(--success))]" />
            </div>
            <div className="space-y-3">
              {['Routes protected', 'Queries cached', 'Mutations confirmed'].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-xl border bg-[hsl(var(--card))] px-3 py-2 text-sm">
                  <span>{item}</span>
                  <span className="text-xs font-medium text-[hsl(var(--success))]">Ready</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StaggerList itemCount={5} className="dashboard-reveal grid grid-flow-dense grid-cols-1 gap-4 md:grid-cols-6">
        <StaggerItem className="md:col-span-3">
          <StatCard title="Revenue" value="$108K" change="+18.4% this month" icon={Banknote} />
        </StaggerItem>
        <StaggerItem className="md:col-span-3">
          <StatCard title="Active users" value="12,480" change="+1,204 new sessions" icon={UsersRound} />
        </StaggerItem>
        <StaggerItem className="md:col-span-2">
          <StatCard title="Guarded routes" value="24" change="Role mapped" icon={ShieldCheck} />
        </StaggerItem>
        <StaggerItem className="md:col-span-2">
          <StatCard title="API health" value="99.9%" change="12s timeout" icon={Activity} />
        </StaggerItem>
        <StaggerItem className="md:col-span-2">
          <StatCard title="Workflows" value="6" change=".agent rules active" icon={Workflow} />
        </StaggerItem>
      </StaggerList>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
        <LineChartCard title="Revenue trend" description="Monthly recognized revenue." data={revenue} />
        <BarChartCard title="User growth" description="Weekly activation count." data={growth} />
      </section>

      <section id="workflow" className="ops-section grid gap-8 py-12 lg:grid-cols-[20rem_1fr]">
        <div className="ops-pin h-fit">
          <PageHeader title="Operational spine" description="Scroll-pinned implementation patterns baked into this core." />
        </div>
        <div className="space-y-6">
          {[
            ['API discipline', 'Pages consume React Query hooks only. Feature API files own transport and invalidation contracts.'],
            ['Form discipline', 'Every mutation form uses React Hook Form plus Zod schemas and reusable field wrappers.'],
            ['Risk discipline', 'Dangerous actions ask confirm first, mutate second, then emit Sonner toast.'],
          ].map(([title, description]) => (
            <Card key={title} className="insight-card group overflow-hidden hover:border-[hsl(var(--ring)/0.45)]">
              <CardHeader>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="max-w-3xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[.8fr_1.2fr]">
        <PieChartCard title="Role mix" description="Permission groups by user role." data={roles} />
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityList />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
