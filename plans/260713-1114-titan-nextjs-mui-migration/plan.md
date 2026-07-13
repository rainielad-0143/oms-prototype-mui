# Titan — Prototype → Next.js + MUI Migration

_Owner: Carlo (Lead Eng) · Executor: Nico (Frontend) · Created 2026-07-13_

## Objective
Faithfully recreate the Titan vanilla-JS clickable prototype as a production-ready
**Next.js 16 (App Router) + React 19 + MUI 9** codebase. Preserve layout, styling,
navigation, responsiveness, and behavior. Mock data only — no real backend.

## Source of truth
`prototype/Team_Titan_prototype/prototype/` — `index.html`, `login.html`, `styles.css`,
`app.js`, `mock-data.js`, `views-*.js`. Match these visually and behaviorally.

## Confirmed decisions (see `clarifications.md`)
1. All 4 theme palettes (Evergreen/Indigo/Graphite/Midnight-dark) + topbar switcher.
2. Real App Router routes per view under one shared authenticated `(dashboard)` layout.
3. Fake localStorage auth + in-app Employee/Leader toggle. Reuse existing sign-in screen.

## Architecture at a glance
- **Providers** (`app/providers/`): `ThemeModeProvider` (themeId + MUI theme), `RoleProvider` (role).
  Both localStorage-synced, client-only, read in `useEffect` to avoid hydration mismatch.
- **Theme** (`lib/theme/`): `create-theme.ts` factory (extracts existing theme, parameterized by palette) + `palettes.ts` (4 token sets). `theme-provider.tsx` slimmed to consume context.
- **Data** (`lib/data/`, `lib/types.ts`, `lib/format.ts`): typed mock data + selector functions (contract seam for a future real API) + helpers (`fmtDateTime`, `googleCalUrl`, `avatarColor`, `initials`).
- **Layout** (`app/components/layout/`): `AppShell` (auth guard + frame), `Sidebar`, `Topbar`, `ThemeSwitcher`, `RoleToggle`, `UserChip`.
- **UI kit** (`app/components/ui/`): reusable primitives replacing prototype CSS helpers.
- **Features** (`app/components/{analytics,objectives,ai,feedback}/`): per-view trees.
- **Charts**: pure SVG/CSS ports (no Recharts) — see phase 01 rationale.

## Phases
| # | Phase | Owner | Status | Depends on |
|---|-------|-------|--------|------------|
| 01 | [Foundation: types, data, theme, UI kit](phase-01-foundation.md) | Nico | ✅ done | — |
| 02 | [App shell: layout, nav, auth](phase-02-app-shell.md) | Nico | ✅ done | 01 |
| 03 | [Analytics view](phase-03-analytics.md) | Nico | ✅ done | 01, 02 |
| 04 | [Objectives view](phase-04-objectives.md) | Nico | ✅ done | 01, 02 |
| 05 | [AI Assistant view](phase-05-ai-assistant.md) | Nico | ✅ done | 01, 02 |
| 06 | [My Feedback view](phase-06-my-feedback.md) | Nico | ✅ done | 01, 02 |
| 07 | [Feedback (give) view — leader-only](phase-07-feedback-give.md) | Nico | ✅ done | 01, 02, 04 |
| 08 | Polish: 4 palette tokens + fidelity fixes | Nico | ✅ done | 01–07 |
| 09 | Review (Gab) + fixes: theme-invariant status green, `/feedback` guard race, session persistence | Gab/Nico | ✅ done | 01–08 |

Build order is strict: 01 → 02 first (shared layout before pages), then 03–07 each
self-contained. Nico summarizes after each phase (migrated / reusable components / deviations / assumptions).

## Cross-cutting acceptance criteria
- No file > ~200 lines; no duplicated/enhanced files — extend existing theme-provider + sign-in screen.
- Styling via MUI theme tokens + `sx`/`styled`; no ad-hoc inline hex once theme is in place.
- Responsive parity: sidebar collapses to temporary Drawer < 900px; grids stack (match `styles.css` breakpoints).
- `npm run build` + `npx tsc --noEmit` clean after every phase.
- Role/theme switches re-render all dependent views; state persists across reload.

## Key deviations / assumptions
- Charts ported as small SVG/CSS components (dependency-free) rather than adding Recharts (YAGNI/KISS).
- Nav uses MUI icons approximating the unicode glyphs (production feel) — brand mark kept as ◆/diamond.
- `googleCalUrl` kept as a real Google Calendar template link (no backend needed).
- Midnight palette = MUI `mode: "dark"`; light palettes = `mode: "light"`.
- Mock data is static; mutations (schedule/finalize) are in-memory session state (matches prototype).
