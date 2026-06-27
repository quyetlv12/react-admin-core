# Admin React Core

Production-ready React + Vite + TypeScript admin dashboard foundation.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4 with shadcn-compatible Radix primitives
- React Router DOM
- TanStack React Query
- React Hook Form + Zod
- React Select
- Sonner toast
- Recharts
- Axios API client
- Lucide React icons
- CVA variants
- GSAP React for scoped dashboard motion

## Run

```bash
npm install
cp .env.example .env
npm run dev
npm run build
```

`npm run build` runs TypeScript and Vite production build.

## Architecture

```txt
src/
  app/providers       root providers
  app/routes          route tree and guards
  components/ui       shadcn-compatible primitives
  components/common   loading, empty, error, confirm, toolbar
  components/form     RHF field wrappers
  components/table    reusable data table
  components/chart    chart cards
  config              app, menu, permission config
  features/auth       login/session pattern
  features/dashboard  overview and charts
  features/users      reference CRUD module
  hooks               shared hooks
  layouts             admin/auth shells
  lib                 API client, query client, auth, utils
```

## Add CRUD Module

1. Create `src/features/<module>/api`, `hooks`, `schemas`, `types`, `components`, `pages`.
2. Put transport calls in `api`, React Query hooks in `hooks`, Zod validation in `schemas`, TS models in `types`.
3. Build form with `src/components/form/*`.
4. Build list with `DataToolbar` + `DataTable`.
5. Wrap delete/disable/bulk actions with `useConfirm`.
6. Emit success/failure via Sonner in mutation hooks.
7. Add route in `src/app/routes/index.tsx`.

## Add Menu Item

Update `src/config/menu.config.ts`:

```ts
{
  title: 'Projects',
  href: '/projects',
  icon: FolderKanban,
  permission: permissions.projectsView,
}
```

Sidebar reads this config and applies active state, nested menu, and permission filtering.

## Add Permission

1. Add key to `permissions` in `src/config/permission.config.ts`.
2. Map key to each role in `rolePermissions`.
3. Use `ProtectedRoute permissions={[permissions.someKey]}` for route protection.
4. Use `usePermission().can(permissions.someKey)` inside UI.

## Agent Rules

Project rules live in `AGENTS.md` and `.agent/rules/*`. They encode ClaudeKit/ag-kit-style workflow guardrails without generated runtime code.
