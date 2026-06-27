# Testing And Verification Rules

- Run `npm run build` after broad implementation work.
- Run `npm run lint` when lint config supports the codebase.
- Add focused tests before changing shared API, auth guard, table, or form behavior.
- If a verification script is missing, report it clearly.
- Do not claim TypeScript is clean until `tsc` or `npm run build` passes.
- Verify forms cover validation errors, loading state, disabled submit, and success/failure toasts.
