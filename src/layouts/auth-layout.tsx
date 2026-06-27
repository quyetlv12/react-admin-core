import { Outlet, useLocation } from 'react-router-dom'
import { PageMotion } from '@/components/motion/page-motion'
import { AppLogo } from '@/components/common/app-logo'

export function AuthLayout() {
  const location = useLocation()

  return (
    <main className="grid min-h-svh w-full max-w-full overflow-x-hidden bg-[hsl(var(--background))] text-[hsl(var(--foreground))] lg:grid-cols-[1fr_0.85fr]">
      <section className="relative hidden overflow-hidden border-r bg-[hsl(var(--card))] p-12 text-[hsl(var(--card-foreground))] lg:flex lg:flex-col lg:justify-between">
        <img
          src="https://picsum.photos/seed/admin-command-center/1600/1200"
          alt=""
          className="absolute inset-x-12 bottom-12 h-72 rounded-2xl border object-cover opacity-90 grayscale"
        />
        <div className="relative">
          <AppLogo />
        </div>
        <div className="relative mb-96 max-w-3xl">
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-normal">Build once. Ship every admin system faster.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[hsl(var(--muted-foreground))]">
            Clean architecture for dashboards, permissions, CRUD, forms, tables, charts, and guarded workflows.
          </p>
        </div>
      </section>
      <section className="grid place-items-center px-4 py-10">
        <PageMotion motionKey={location.pathname}>
          <Outlet />
        </PageMotion>
      </section>
    </main>
  )
}
