# Phase 01 — Foundation: types, data, theme, UI kit

**Owner:** Nico · **Priority:** P0 (blocks all) · **Status:** pending

## Goal
Stand up the shared foundation: typed data layer, 4-palette theme system, and the reusable
UI kit that every view composes from. No routes/pages yet.

## Context links
- Prototype design system: `prototype/Team_Titan_prototype/prototype/styles.css`
- Prototype helpers: `prototype/Team_Titan_prototype/prototype/app.js` (UI object)
- Prototype data: `prototype/Team_Titan_prototype/prototype/mock-data.js`
- Existing theme: `app/components/theme-provider.tsx` (EXTEND — do not duplicate)

## Files to create
**Data & helpers (`lib/`)**
- `lib/types.ts` — `Employee`, `Objective`, `Criterion`, `Evidence`, `PeerReview`, `ReceivedEvaluation`, `TeamEvaluation`, `ScheduledEval`, `AiContent`, `Department`, `Role = "employee" | "leader"`, `ThemeId`.
- `lib/data/employees.ts`, `objectives.ts`, `evaluations.ts` (received + team + scheduled + google-cal), `ai.ts`, `analytics.ts` (departments, trends, distribution, kpis), `current-user.ts`, `index.ts` (barrel).
- `lib/data/selectors.ts` — **contract seam** (sync now, async-swappable later):
  `getObjectivesByOwner(name)`, `getTeam(dept)`, `getReceivedEvaluation(name)`, `getTeamEvaluations()`, `topPerformers(n)`, `lowPerformers(threshold)`, `statusMix(objs)`.
- `lib/format.ts` — `fmtDateTime`, `googleCalUrl`, `avatarColor(seed)`, `initials(name)`, `escape` NOT needed (React escapes).

**Theme (`lib/theme/`)**
- `lib/theme/palettes.ts` — 4 token sets from `styles.css` `:root` + `[data-theme=...]`. Each: `{ mode, primary(lime/accent), secondary(green-deep), background, surface, text, divider, brand{dark,forest,lime,accentSoft,track,onPrimary}, status{green,amber,red,blue}+soft }`.
- `lib/theme/create-theme.ts` — factory `createAppTheme(themeId): Theme`. Move the existing `createTheme({...})` body here; keep ALL custom typography variants + component overrides; parameterize `palette` + CssBaseline body bg from the palette token set.

**Providers (`app/providers/`)**
- `theme-mode-provider.tsx` — `"use client"`. Context `{ themeId, setThemeId }`. Reads `localStorage["titan-theme"]` in `useEffect`, persists on change. Wraps children in `MuiThemeProvider(createAppTheme(themeId))` + `CssBaseline` + `GlobalStyles` (move keyframes here from theme-provider).
- `role-provider.tsx` — `"use client"`. Context `{ role, setRole }`. Reads/persists `localStorage["titan-role"]`.
- `app-providers.tsx` — composes both, used by root layout.

**UI kit (`app/components/ui/`)** — each `"use client"` only if it needs hooks; presentational ones stay server-safe.
- `section-card.tsx` — `SectionCard({title, hint, action, children})` → `Card`/`Paper` + header row. Replaces `.card`/`.card-title`.
- `stat-tile.tsx` — `StatTile({label, value, delta?, up?})`. Replaces `UI.statTile`.
- `status-chip.tsx` — `StatusChip({status})` maps on-track/at-risk/completed/draft/pending → MUI `Chip` colors. Replaces `UI.statusBadge` + `.badge`.
- `progress-bar.tsx` — `ProgressBar({value, tone})` → styled `LinearProgress`. Replaces `UI.progress`.
- `person-cell.tsx` — `PersonCell({name, sub?, size?})` → `Avatar`(color from `avatarColor`) + text. Replaces `UI.who`/`UI.avatar`.
- `tag.tsx` — `Tag` → small `Chip` (outlined). Replaces `.tag`.
- `hero-banner.tsx` — `HeroBanner({name, subtitle, ctaHref})` deep-green banner. Replaces `UI.heroBanner`.
- `check-list.tsx` — `CheckList({items:{text,done}[]})` using `Check`/`RadioButtonUnchecked` icons. Replaces `.check-list`.
- `app-dialog.tsx` — `AppDialog({open,title,onClose,actions,children})` wrapper over MUI `Dialog`; plus `useToast()` (simple dialog-based confirm, replaces prototype `toast`). Replaces `.modal` + `Modal`.
- `charts/sparkline.tsx`, `charts/bar-chart.tsx`, `charts/donut.tsx`, `charts/insight-bar.tsx` — SVG/CSS ports of `UI.sparkline`/`barChart`/`donut`/`insightBar`. Use theme palette colors, not hardcoded hex.

## Files to modify
- `app/components/theme-provider.tsx` → re-export / thin-wrap `ThemeModeProvider` (keep default export name so `layout.tsx` import still resolves), OR delete usage and point `layout.tsx` at `AppProviders`. Preserve the module augmentation (`declare module` blocks) — move them next to `create-theme.ts` or keep in theme-provider and import. **Must not break `sign-in-screen.tsx`** (uses custom typography variants + palette.brand).
- `app/layout.tsx` → wrap children in `<AppProviders>` instead of the old `<ThemeProvider>`.

## MUI mapping reference (prototype → MUI)
| Prototype | MUI |
|---|---|
| `.card` / `.card-title` | `Card`/`Paper` + `SectionCard` |
| `.stat-tile` | `Paper` + `Typography` (`StatTile`) |
| `statusBadge` / `.badge` | `Chip` (`StatusChip`) |
| `.progress` | `LinearProgress` (`ProgressBar`) |
| `.tag` | `Chip` size=small (`Tag`) |
| `who`/`avatar` | `Avatar` + `Stack` (`PersonCell`) |
| `.modal` | `Dialog` (`AppDialog`) |
| nav | `Drawer` + `List` + `ListItemButton` |
| role switch | `ToggleButtonGroup` |
| theme switch | `Button` + `Menu` |
| `.check-list` | `List` + icons |
| forms | `TextField`, `Select`, `Checkbox`, `Rating` |
| charts | inline SVG / CSS `conic-gradient` |

## Charts decision (rationale)
Keep pure SVG/CSS. Prototype charts are simple, deterministic, and dependency-free.
Recharts (~500KB + React reconciliation) would violate the "no heavy deps" constraint and
KISS/YAGNI, and make exact visual parity harder. Ports are <60 lines each.

## Todo
- [ ] `lib/types.ts` + `lib/format.ts`
- [ ] `lib/data/*` (typed port of mock-data.js) + `selectors.ts`
- [ ] `lib/theme/palettes.ts` (4 palettes) + `create-theme.ts` (extract existing theme)
- [ ] `app/providers/*` (theme-mode, role, app-providers) + localStorage sync
- [ ] slim `theme-provider.tsx`; rewire `layout.tsx`
- [ ] `app/components/ui/*` primitives + charts
- [ ] `npx tsc --noEmit` clean; sign-in screen still renders unchanged

## Success criteria
- All mock data typed and importable via `@/lib/data`.
- Switching `themeId` in a scratch test recolors MUI components; Midnight = dark mode.
- UI-kit primitives render standalone and pull all color/spacing from theme tokens.
- Existing sign-in screen visually unchanged.

## Deviations / assumptions
- Module augmentation for custom Typography variants preserved (sign-in depends on it).
- `avatarColor` reuses the prototype's 8-color hash palette for parity.
