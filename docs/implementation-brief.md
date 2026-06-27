# Production Admin Core Implementation Brief

Date: 2026-06-27

## Current State

- Initial inspection found `/Users/macbook/Documents/admin-react-core` empty.
- During verification, a concurrent implementation appeared with `package.json`, `package-lock.json`, `src/`, `public/`, Vite config, TypeScript config, Oxlint config, and `node_modules`.
- The project is still not a Git repository at this path.
- Current dependencies already include the requested stack: React, Vite, TypeScript, Tailwind, Radix/shadcn-compatible primitives, React Hook Form, Zod, TanStack Query, React Router DOM, React Select, Sonner, Axios, Lucide, CVA, and Recharts.
- Current scripts are `dev`, `build`, `lint`, and `preview`; there is no dedicated `test` or `typecheck` script yet. `build` runs `tsc -b && vite build`.
- Current folders mostly match the target shape and additionally include `src/constants`, `src/services`, `src/stores`, and `src/types`. Treat those as shared/cross-cutting only; domain API work should remain in `src/features/<feature>/api`.
- No local `claudekit-skills` or `ag-kit` checkout was found under the project. Public references describe AG Kit as an agent toolkit that injects `.agents/` with agents, skills, and workflows, and ClaudeKit as an AgentKit-powered system of skills, agents, and workflows.

## Goal

Build a reusable admin dashboard core using React, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod, TanStack Query, React Router DOM, React Select, Sonner, Lucide, CVA, chart components, and an Axios or fetch-based HTTP wrapper.

The first implementation should establish the core shell, provider stack, routing, HTTP/query layer, auth scaffolding, dashboard/users feature patterns, reusable forms, reusable tables, confirm dialog, toast handling, and configuration-driven menu/permissions.

## Required Folder Shape

```text
src/
  app/
    providers/
    routes/
  components/
    ui/
    common/
    form/
    table/
    chart/
  config/
  features/
    auth/
    dashboard/
    users/
  hooks/
  layouts/
  lib/
```

Feature modules should use this internal shape where relevant:

```text
src/features/users/
  api/
  components/
  hooks/
  schemas/
  types/
```

## Data Flow

1. Route components under `src/app/routes` select a layout and render page-level feature composition.
2. Pages call feature hooks only.
3. Feature hooks call feature API clients through TanStack Query.
4. Feature API clients call the shared HTTP client in `src/lib`.
5. Schemas validate form input and API boundary payloads where practical.
6. Config drives navigation, route metadata, and permissions.

## Non-Negotiable Rules

- No direct API calls in pages, layouts, or presentational components.
- Feature API clients live inside `src/features/<feature>/api`.
- Query and mutation hooks live inside `src/features/<feature>/hooks`; only generic hooks live in `src/hooks`.
- Split schemas from types: Zod schemas in `schemas`, TypeScript models/contracts in `types`.
- Menu and permission data must come from `src/config`.
- Every production form uses React Hook Form plus Zod resolver.
- Every dangerous mutation uses the shared confirm dialog before mutation execution.
- Toasts go through Sonner.
- Reusable table must cover search, filters, pagination, row actions, loading, empty, and error states.
- Use Lucide icons for common actions and CVA for reusable variant styling.

## Core Files To Establish First

- `src/app/providers/app-providers.tsx`: query client, router context if needed, auth/session provider, theme provider, and Sonner toaster.
- `src/app/routes/router.tsx`: React Router DOM routes with lazy-loaded feature pages.
- `src/lib/http.ts`: Axios or fetch wrapper with base URL, typed response handling, auth header injection, and normalized errors.
- `src/lib/query-client.ts`: TanStack Query defaults, retry policy, stale time, and error handling conventions.
- `src/config/navigation.ts`: menu items with labels, paths, icons, and permission keys.
- `src/config/permissions.ts`: role/permission mapping and route guards.
- `src/components/common/confirm-dialog.tsx`: shared confirmation workflow for dangerous mutations.
- `src/components/table/data-table.tsx`: reusable admin table abstraction.
- `src/components/form/*`: RHF-compatible field wrappers for input, select, checkbox, date, and submit actions.
- `src/features/auth/*`: login/session/guard pattern.
- `src/features/users/*`: reference CRUD feature showing API, hooks, schemas, types, form, table, actions, confirm, and toast flow.
- `src/features/dashboard/*`: summary cards and chart examples wired through the same query pattern.

## ag-kit / ClaudeKit Integration Requirements

- Keep agent capability files separate from runtime app code.
- Record workflow rules in `AGENTS.md` and implementation briefs in `docs/*`.
- Do not run `npx @vudovn/ag-kit init` or a ClaudeKit install command during UI implementation unless the owner explicitly approves adding generated agent folders.
- If agent tooling is added later, document:
  - exact command used,
  - generated or overwritten paths,
  - selected agents/skills/workflows,
  - how project rules in `AGENTS.md` map to the generated workflow files.

## Validation Plan

After the React project exists, run:

```bash
npm run lint
npm run test
npm run build
```

Current repo note: `npm run typecheck` and `npm run test` are not available yet. Add them when tests are introduced, or report them as unavailable. Use the declared package manager if it is not npm. Add focused tests for HTTP error normalization, auth guards, reusable table behavior, form schema validation, and dangerous mutation confirmation.

## External References Checked

- AG Kit README: https://github.com/vudovn/ag-kit documents `npx @vudovn/ag-kit init`, `.agents/`, agents, skills, workflows, persistent memory, and context compression.
- ClaudeKit docs: https://docs.claudekit.cc/docs/getting-started/introduction/ describes ClaudeKit as AgentKit-powered skills, agents, and workflows.
