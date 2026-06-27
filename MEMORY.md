# Project Memory

## 2026-06-27

- Repo `/Users/macbook/Documents/admin-react-core` was empty at initial inspection: no Git metadata, package files, source tree, project-local instructions, or docs.
- During verification, a concurrent implementation appeared with Vite/React files, `package.json`, `package-lock.json`, `node_modules`, `src/`, and `public/`. The path still is not a Git repository.
- Added project rules in `AGENTS.md` and an implementation handoff in `docs/implementation-brief.md` for a production React + Vite + TypeScript admin dashboard core.
- Current implementation scripts: `dev`, `build`, `lint`, and `preview`; no dedicated `test` or `typecheck` script yet.
- Decision: keep ClaudeKit/ag-kit style assets as a workflow/documentation layer unless explicitly approved; do not create generated `.agent` or `.claude` folders during core UI implementation.
- Validation: docs were read back after editing; runtime gates were not run because the task was limited to architecture/rules/workflow docs and concurrent implementation is owned by another agent.

## 2026-06-27

- Scaffolded React + Vite + TypeScript admin core with Tailwind v4, shadcn-compatible Radix primitives, Query provider, theme provider, router, auth layout, admin layout, sidebar, topbar, confirm dialog, Sonner toast, Axios API client, and permission config.
- Added dashboard overview with KPI cards, Recharts cards, recent activity, quick actions, and GSAP `useGSAP` ScrollTrigger pin/stack motion scoped to the dashboard page.
- Added users CRUD reference module with mock API, Query hooks, Zod schema, RHF form, React Select field, reusable data table, search/filter/pagination/actions, detail/edit/create dialogs, delete confirm, and toast feedback.
- Added `.env.example`, README usage/extension docs, and `.agent/rules/*` project workflow rules.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173`.

## 2026-06-27

- Restyled admin UI toward Modern SaaS Admin inspired by Linear/Vercel/Stripe/shadcn: slate/zinc background, white/zinc cards, rounded-2xl surfaces, lighter shadows, sticky blurred header, clearer sidebar active state, neutral shadcn-style buttons, softer table hover rows, and toned-down dashboard surfaces.
- Replaced spinner-heavy loading with reusable skeleton blocks and added cleaner chart grid/tooltip styling.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173`.

## 2026-06-27

- Standardized overlays on shadcn/Radix primitives: added `AlertDialog` for dangerous confirmation flows and `Sheet` for mobile sidebar navigation.
- Moved `buttonVariants` into a non-component helper file to keep Fast Refresh lint clean.
- Validation passed: `npm run build`, `npm run lint`.

## 2026-06-27

- Fixed admin sidebar scroll behavior by making desktop sidebar `fixed` with `lg:pl-72` content offset and keeping only the main content area scrollable.
- Mobile navigation remains a `Sheet` and closes on menu navigation.
- Validation passed: `npm run build`, `npm run lint`.

## 2026-06-27

- Added App Appearance Settings with Zustand persist under `admin-core-appearance`, realtime CSS variable application, no-flash preload script, and system/light/dark theme support.
- Added configurable primary color, vertical/horizontal layout, sidebar mode, header fixed/static mode, radius, and density controls with shadcn `Sheet` UI and Sonner feedback.
- Split admin layout into `AdminLayout`, `VerticalLayout`, `HorizontalLayout`, shared `Header`, shared mobile menu sheet, `Sidebar`, and `HorizontalMenu` using `menu.config.ts`.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173`.

## 2026-06-27

- Expanded dashboard core with additional shadcn-compatible UI primitives: separator, tabs, tooltip, popover, command, calendar, table, pagination, and breadcrumb.
- Added missing required dependencies: `@tanstack/react-table`, `date-fns`, `react-day-picker`, `cmdk`, `react-dropzone`, `nanoid`, `lodash-es`, plus Radix tabs/tooltip/separator.
- Added `components/core/App*` wrappers for the requested core component names, backed by existing shared primitives to avoid duplicate logic.
- Converted reusable `DataTable` to TanStack Table and updated upload field to use React Dropzone.
- Added admin pages: user create/edit/detail, settings, profile, notifications, activity log, maintenance, empty state, table demo, form demo, chart demo, component preview, and 403/404/500 error pages.
- Updated routes, sidebar menu, header breadcrumb, notification dropdown, and user dropdown.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173`.

## 2026-06-27

- Integrated `react-currency-input-field` and added reusable `FormCurrencyInput` at `src/components/form/form-currency-input.tsx`.
- `FormCurrencyInput` uses RHF `Controller`, shared `FormFieldWrapper`, shadcn Input styling, typed `IntlConfig`, prefix/suffix, separators, decimal limits/scales, disabled/loading/error/helper states, and stores numeric values via `values.float`.
- Added `AppFormCurrencyInput` core export and expanded `Form Components` demo with Input, Textarea, Select, React Select, Currency Input, DatePicker, Upload, Checkbox, and Switch.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173`.

## 2026-06-27

- Completed token-based Theme System for Light, Dark, and System modes with a dedicated `ThemeProvider`, no-flash preload class application, realtime `prefers-color-scheme` handling, and persisted appearance state under `admin-core-appearance`.
- Added explicit `.light` and `.dark` design tokens for background, foreground, card, popover, sidebar, header, surface, border, input, ring, semantic success/warning/destructive states, radius, and density-driven spacing.
- Refactored admin shell, shadcn-compatible primitives, appearance controls, forms, tables, common states, status badges, dashboard, user detail, and demo pages away from hardcoded slate/zinc/emerald/amber/red theme classes into CSS variable tokens.
- Header theme button now cycles `light -> dark -> system -> light`; AppearanceSettings still provides the full Light/Dark/System switcher.
- Validation passed: `npm run build`, `npm run lint`, hardcoded color pattern scan returned no matches, HTTP smoke check at `http://localhost:5173`. Browser automation was not run because Playwright/Puppeteer are not installed in this repo.

## 2026-06-27

- Integrated the admin animation system with `motion`, `tailwindcss-animate`, and `vaul`.
- Added shared animation config, reduced-motion hook, and reusable motion wrappers under `src/components/motion`: page fade/translate, fade-in, slide-in, scale-in, and stagger list/item with a >50 item guard for table-style lists.
- Added page transitions to admin and auth layouts without remounting sidebar/header providers, animated desktop sidebar width changes, and faded sidebar labels during icon mode transitions.
- Added Vaul-powered `Drawer` primitive and migrated mobile menu plus AppearanceSettings drawer to it.
- Added lightweight overlay/content/dropdown animation classes, table row enter animation gated by row count, dashboard stat-card stagger, card hover lift, empty-state icon scale-in, skeleton reduced-motion handling, and Sonner toast transition classes.
- Existing dashboard GSAP reveal duration was reduced to 300ms and disabled under `prefers-reduced-motion`.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173`. No `npm run test` script exists.

## 2026-06-27

- Added the generic TanStack `AppDataTable` core at `src/components/table/app-data-table.tsx` with loading, empty, error, search, sorting, server-side pagination, column visibility, row selection, bulk action slot, sticky header option, responsive overflow, and row enter animation guarded for large tables.
- Added table support files: toolbar, view options, loading rows, empty state, enhanced pagination, enhanced column header, `useTableState`, and reusable column helpers in `src/types/table.ts` for text, status, date, currency, select, and row actions.
- Updated Users to use `src/features/users/components/users-table.tsx` with checkbox selection, name/avatar, email, role badge, status badge, created date, and View/Edit/Delete actions; delete still flows through the shared confirm dialog and Sonner mutation toast.
- Updated mock users API and query params to support server-side `page`, `limit`, `search`, `sortBy`, and `sortOrder`; table state maps zero-based UI pagination to one-based API pagination.
- Updated the table demo and core export to use the new table core while keeping the legacy `DataTable` import path available for compatibility.
- Validation passed: `npm run lint`, `npm run build`, HTTP smoke check at `http://localhost:5173`. No `npm run test` script exists.

## 2026-06-27

- Added `src/features/profile` module with profile API, React Query hooks, Zod schemas, typed profile/password payloads, page, account summary, avatar upload, profile form, security card, and change password form.
- Profile page now uses two tabs: personal information and security. Personal tab supports avatar preview/upload, full name, readonly email/role, phone, department, bio, and save loading state. Security tab supports current/new/confirm password, show/hide password, password strength indicator, loading state, and logout-all-devices confirm dialog.
- Mock profile API implements `GET /me`, `PATCH /me`, `POST /me/change-password`, `POST /me/avatar`, and logout-all-devices behavior; profile/avatar updates sync the demo session so header identity updates after query invalidation.
- Routed `/profile` to the feature page and updated the user dropdown to show Profile, Change password, and Logout.
- Validation passed: `npm run build`, `npm run lint`, HTTP smoke check at `http://localhost:5173/profile`. No `npm run test` script exists.

## 2026-06-27

- Added Vietnamese core introduction document at `docs/core-introduction.md`, covering purpose, design direction, stack, layout/theme/animation/table/form systems, available pages, architecture flow, run commands, CRUD extension guide, conventions, and core value.
- Validation: read back the document after writing; runtime gates were not run because this was a Markdown-only documentation change.
