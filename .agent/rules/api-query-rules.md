# API And Query Rules

- Shared HTTP behavior lives in `src/lib/api-client.ts`.
- Feature API files live in `src/features/<module>/api`.
- React Query hooks live in `src/features/<module>/hooks`.
- Query keys must be stable factories.
- Mutations must invalidate the smallest useful query scope.
- API errors must be normalized before surfacing to UI.
- Pages must not import `apiClient` or feature API files directly.
