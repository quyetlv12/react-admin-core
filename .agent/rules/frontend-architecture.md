# Frontend Architecture Rules

- Read `AGENTS.md`, `docs/implementation-brief.md`, and current folder shape before editing.
- Keep runtime code inside `src/*`; keep agent workflow notes inside `.agent/rules`, `AGENTS.md`, or `docs/*`.
- Do not edit outside task scope or rewrite modules owned by another change.
- Pages compose feature hooks and UI only; no direct HTTP/API calls in pages.
- Add new domain work under `src/features/<module>`.
- Prefer shared components in `src/components/common`, `src/components/form`, `src/components/table`, and `src/components/chart`.
- Do not break public props for core reusable components without migration notes.
