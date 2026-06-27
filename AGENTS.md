# Admin React Core Working Rules

This repository is intended to become a production React + Vite + TypeScript admin dashboard core. Keep changes scoped and do not rewrite feature work owned by another agent.

## Architecture Contract

- Stack: React, Vite, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod, TanStack Query, React Router DOM, React Select, Sonner, Lucide, CVA, charts, and an Axios or fetch-based HTTP wrapper.
- Target folders:
  - `src/app/providers` for root providers such as router, query client, theme, auth, and toasters.
  - `src/app/routes` for route definitions and lazy route wiring.
  - `src/components/ui` for shadcn-owned primitives only.
  - `src/components/common` for shared app components.
  - `src/components/form`, `src/components/table`, and `src/components/chart` for reusable form, table, and chart abstractions.
  - `src/config` for menu, permissions, environment, route metadata, and app constants.
  - `src/features/auth`, `src/features/dashboard`, and `src/features/users` for feature-owned APIs, hooks, schemas, types, and components.
  - `src/hooks` for shared hooks only.
  - `src/layouts` for shell, auth, and dashboard layouts.
  - `src/lib` for HTTP client, query client helpers, auth/session helpers, utilities, and CVA helpers.

## Boundary Rules

- Pages and route components compose UI and call hooks only. They must not call API clients directly.
- API calls live inside feature modules, for example `src/features/users/api/users.api.ts`.
- Do not add new domain API clients to `src/services`; reserve shared service folders for cross-cutting adapters only when unavoidable.
- Query and mutation hooks live in feature hooks, for example `src/features/users/hooks/use-users-query.ts`. Shared non-feature hooks belong in `src/hooks`.
- Zod schemas and TypeScript types are split. Keep validation in `*.schema.ts`; keep domain/API types in `*.types.ts`.
- Navigation menu, route metadata, and permission rules come from `src/config`, not from hardcoded layout conditionals.
- All forms use React Hook Form with Zod resolver. Do not hand-roll validation state for production forms.
- Dangerous mutations such as delete, disable, bulk update, or role change must go through the confirm dialog pattern before calling the mutation.
- User feedback uses Sonner toasts. Do not create ad hoc toast systems.
- Tables use a reusable table abstraction with search, filters, pagination, row actions, loading, empty, and error states.

## Integration Notes

- Treat ClaudeKit/ag-kit style tooling as a project workflow layer: rules, skills, agents, and workflows should document how agents work in the repo without changing runtime code.
- Do not add or overwrite `.agent`, `.claude`, or generated skill folders unless explicitly requested.
- If a future setup uses `ag-kit`, document the exact init/update command, such as `npx @vudovn/ag-kit init`, and any overwritten paths before running it.
- Agent-facing rules belong in `AGENTS.md` or `docs/*`; runtime React code belongs under `src/*`.

## Verification

Once implementation files exist, run the closest available gates before reporting completion:

- `npm run lint`
- `npm run test`
- `npm run build`

If a script is unavailable, report that explicitly. If the package manager is not npm, use the package manager declared by the project.
