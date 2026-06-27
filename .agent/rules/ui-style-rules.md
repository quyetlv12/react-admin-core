# UI Style Rules

- Use shadcn-compatible primitives in `src/components/ui` as the styling base.
- Keep admin UI dense, readable, and operational; avoid marketing-page composition for app screens.
- Use design tokens from `src/index.css` and Tailwind utilities, not random hex colors.
- Keep border radius at `0.5rem` unless a primitive requires otherwise.
- Loading, empty, and error states must be visible and actionable.
- Buttons must have clear contrast. Destructive buttons require confirm flow.
- Tables must support search, filter, pagination, row actions, and responsive overflow.
