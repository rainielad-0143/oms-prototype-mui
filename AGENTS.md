## Design Tokens & Theme Configuration

**Source of Truth:** `/lib/theme/` with complete multi-theme support.

- **Palettes:** `/lib/theme/palettes.ts` — 4 variants (evergreen, indigo, graphite, midnight) with 4 semantic status colors (green/amber/red/blue, theme-invariant)
- **Typography:** `/lib/theme/typography.ts` — static scale across all themes (8 custom variants + standard MUI variants)
- **Theme Factory:** `/lib/theme/create-theme.ts` — builds complete MUI theme + module augmentation for custom tokens
- **Component Styles:** `/lib/theme/component-overrides.ts` — global MUI component customizations (applied app-wide)
- **Shadows:** `/lib/theme/shadows.ts` — shared elevation tokens (e.g. `CARD_SHADOW`)
- **Styled Components:** `/lib/theme/components/` — reusable, presentation-only styled MUI primitives (see "Reusable Styled Components" below)

**How to use:**
- Colors: `theme.palette.primary.main`, `theme.palette.brand.lime`, `theme.palette.status.green.main`
- Spacing: `theme.spacing(1)` = 8px, `theme.spacing(2)` = 16px (use decimals for sub-units: `theme.spacing(0.75)` = 6px)
- Typography: `theme.typography.h1`, `theme.typography.body1`, or custom variants like `interSemiBold`
- Border radius: `theme.shape.borderRadius` = 14px (cards), `9px` (buttons/inputs)
- Styled components: `import { DashboardCard, SectionHeading, PageStack } from "@/lib/theme/components"`

---

## Reusable Styled Components

**Location:** `/lib/theme/components/` — one file per underlying MUI primitive, named after it (`Paper.tsx`, `Stack.tsx`, `Typography.tsx`, `Button.tsx`, `Card.tsx`, `TextField.tsx`, `Chip.tsx`, `Dialog.tsx`, `Grid.tsx`, `Table.tsx`, `Tabs.tsx`, `Box.tsx`). Each file exports one or more semantic, purpose-named components. Import everything from the barrel: `@/lib/theme/components`.

**Current exports:**
- `Paper.tsx` → `DashboardCard` — standard outlined card surface (divider border + `CARD_SHADOW` + `p: 2.25`)
- `Typography.tsx` → `SectionHeading` (section-level `h2`, `interSemiBold`), `EmptyStateText` (centered muted empty-state text, `py: 3`)
- `Stack.tsx` → `PageStack` — page-level content column (`spacing={2}`)
- All other primitive files exist but are **reserved** (no exports yet) — each has a comment noting where that primitive's styling currently lives.

**Conventions:**
- File name mirrors the MUI primitive (PascalCase); export name describes its role in the UI (`DashboardCard`, not `StyledPaper`).
- Use `styled()` from `@mui/material/styles` when the component adds real CSS. When it only presets props (variant/element/spacing) with no CSS, use a thin preset wrapper — **React 19 ignores `defaultProps` on function components**, so `styled(X).defaultProps = {…}` fails at both type- and runtime.
- Presentation only — **no business logic, state, or data** in these files.
- **Grow the existing files** — add new reusable exports to the matching primitive file (the barrel picks them up automatically). Do not create new organizational patterns or invent abstractions to fill reserved files.
- Extract to this layer when a pattern is reused **or** clearly represents the design language; keep one-off / page-specific styling local as inline `sx` until it naturally becomes reusable.

---

## Development Rules

### Do

- Use **Material UI (MUI) v9.2.0** exclusively. Ensure all code is compatible with MUI v9.2.0 APIs and conventions.
- Use design tokens from `/lib/theme/` for **all** styling (colors, spacing, typography, border radius, shadows, etc.).
- Consume tokens via `theme` object in `sx` props or styled components (`theme.palette`, `theme.spacing()`, `theme.typography`).
- Reuse the shared styled components in `/lib/theme/components/` for common surfaces/patterns (e.g. `DashboardCard`, `SectionHeading`, `PageStack`); prefer `styled()` for reusable styling and reserve `sx` for one-off / page-specific tweaks.
- Use **ApexCharts** for all chart visualizations. Do not recreate charts using custom HTML or CSS.
- Prefer MUI components (`Box`, `Stack`, `Grid`, `Paper`, `Container`, etc.) over native HTML elements whenever an equivalent component exists.
- Build **small, reusable, and focused** components. Favor composition over large, monolithic components.
- Keep changes incremental. Prefer small files, small commits, and focused diffs.
- Reuse existing components, utilities, hooks, and theme tokens before creating new ones.
- Follow the existing project structure, naming conventions, and architectural patterns.
- Match the provided prototype as closely as possible unless instructed otherwise.

## Don't

- Do **not** hardcode color values, spacing, typography, border radii, or shadows. Use `theme.*` values from `/lib/theme/` (and shared tokens like `CARD_SHADOW` from `/lib/theme/shadows.ts`).
- Do **not** use raw `<div>` elements where an appropriate MUI component exists.
- Do **not** introduce new dependencies without explicit approval.
- Do **not** duplicate logic or components. Check existing hooks, utilities, and components first.
- Do **not** perform repository-wide refactors or rewrites unless explicitly requested.
- Do **not** modify unrelated files while implementing a feature or bug fix.
- Do **not** deviate from the existing design system or design tokens.
- Do **not** add new theme variants or color tokens to palettes without understanding the full 4-theme impact (changes must work consistently across evergreen/indigo/graphite/midnight).

## Default Behavior

Unless explicitly instructed otherwise:

1. Analyze before implementing — check existing components and theme tokens.
2. Reuse existing components whenever possible.
3. Create new reusable components only when necessary.
4. Preserve the current architecture and folder structure.
5. Keep implementations responsive and accessible.
6. Minimize the scope of every change.
7. Explain any assumptions made due to ambiguous requirements.
8. When styling: reach for a shared styled component from `/lib/theme/components/` first; otherwise use the `sx` prop with a `theme` callback for dynamic values, and `useTheme()` for programmatic access to theme tokens.
9. For multi-theme support: test changes visually across all 4 theme variants (use theme switcher in app layout).
10. Reference `/lib/theme/` files when adding new design tokens or custom component styles; add reusable styled components to the matching primitive file in `/lib/theme/components/`.
