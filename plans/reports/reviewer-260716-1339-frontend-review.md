# Frontend Review — Team Titan OMS

Date: 2026-07-16 · Branch: feat/oms-v3 · Scope: entire `app/` frontend + `lib/theme/`
Method: static analysis (grep-quantified patterns) + targeted reads of reusable components, nav, charts, tables, dialogs.

## Summary

The app is well-structured: a solid multi-theme token system, consistent `AppDialog` usage across **all 19** dialog sites, IconButtons that all carry `aria-label`, the modern MUI Grid `size={}` API, and chart colors correctly sourced from theme tokens. The new `lib/theme/components/` layer is a good foundation.

Gaps cluster around: (1) a stated design rule the code doesn't follow (ApexCharts), (2) large amounts of inline styling that bypasses the token/variant system and duplicates layout, (3) partial adoption of the new styled layer, and (4) a11y/responsive polish (heading hierarchy, table overflow, chart semantics).

Positives worth preserving: chip family composition (`StatusChip → Badge`), token-driven chart colors (`band-colors.ts`, `status-mix-segments.ts`), consistent dialog shell.

---

## High Priority

### H1 — Charts contradict the ApexCharts mandate
- **Files:** `app/components/ui/charts/{donut,bar-chart,insight-bar,sparkline}.tsx`, `package.json`, `AGENTS.md`
- **Issue:** AGENTS.md says *"Use ApexCharts for all chart visualizations. Do not recreate charts using custom HTML or CSS."* ApexCharts is **not installed**, and all four charts are hand-built with `Box`/CSS (`conic-gradient` donut, flex-bar chart, etc.).
- **Why:** A design rule the codebase violates is worse than no rule — it misleads every future contributor/AI. Custom charts also lack tooltips, axes, and a11y that a chart lib provides.
- **Recommendation:** Decide the direction explicitly: either (a) adopt ApexCharts and migrate the 4 charts, or (b) drop the ApexCharts mandate from AGENTS.md and formalize the CSS-chart approach (with a11y, below). Given the charts are small and token-driven, (b) is the lower-risk, YAGNI-aligned choice unless richer charts are coming.
- **Impact:** Removes the single biggest doc-vs-code contradiction; unblocks consistent future chart work.

### H2 — Repeated flex-row layout pattern is not abstracted
- **Files:** app-wide — `direction="row"` ×58, `alignItems:"center"` ×40, `justifyContent:"space-between"` ×24 (e.g. `app-dialog.tsx:37`, `donut.tsx:71`, `topbar.tsx`, most `*-tab.tsx`, page headers).
- **Issue:** The "row, centered, spaced-between" header/toolbar pattern is re-typed dozens of times as inline `sx`.
- **Why:** Highest-volume duplication in the app; small inconsistencies (spacing, alignItems variants) creep in, and it's the exact "repeated sx that should become a component" the architecture brief targets.
- **Recommendation:** Add semantic `Stack` presets to `lib/theme/components/Stack.tsx`, e.g. `RowBetween` (row + center + space-between) and `RowStack` (row + center). Migrate incrementally.
- **Impact:** Large reduction in inline `sx`; consistent toolbars/headers; less review noise.

### H3 — Hardcoded typography values bypass the type scale
- **Files:** 19 files, `fontSize:` ×34 (`sidebar.tsx:38,41,47`, `topbar.tsx:49`, `stat-tile.tsx`, `donut.tsx:56`, `kpi-section.tsx`, `theme-switcher.tsx`, …); `fontWeight:` literals ×47.
- **Issue:** Components set `fontSize`/`fontWeight` inline instead of using the theme's typography variants (`interSemiBold`, `interSemiBoldUpper`, `body2`, etc.).
- **Why:** Defeats the static type scale — sizes/weights drift, and a future scale change won't propagate. Directly contradicts AGENTS.md "do not hardcode typography."
- **Recommendation:** Map each inline size to the nearest existing variant; where a genuinely new role exists, add a variant to `typography.ts`. Keep truly one-off numeric tweaks local but rare.
- **Impact:** Enforceable, consistent typographic hierarchy; smaller diffs on future type changes.

### H4 — Tables have no horizontal-scroll container (responsive break)
- **Files:** `app/components/evidence-review/evidence-table.tsx` and other table-bearing tabs (admin `users-tab`, `teams-tab`, etc.).
- **Issue:** `<Table>` is rendered directly inside `SectionCard` with no `TableContainer` / `overflow-x`. On narrow viewports the multi-column tables overflow the card/page.
- **Why:** Breaks the responsive contract on mobile; horizontal page scroll is a usability regression.
- **Recommendation:** Wrap tables in `<TableContainer sx={{ overflowX: "auto" }}>` (or a shared `ScrollableTable` in `Table.tsx`). Consider a card/stacked layout for the smallest breakpoint.
- **Impact:** Tables usable on mobile without breaking page layout.

### H5 — Inconsistent adoption of the new `lib/theme/components` layer
- **Files:** `evidence-table.tsx:80` (inline empty-state Typography instead of `EmptyStateText`), `feedback-editor.tsx:52` (Box empty state), h3 sub-headings in `peer-review/*` (inline instead of a shared heading), surfaces like `ai-chat.tsx:96` / `team-list.tsx:64` (inline radius'd boxes instead of a surface component).
- **Issue:** The consistency layer we just built is only partially used; several sites still hand-roll the same patterns.
- **Why:** Partial adoption means two ways to do the same thing — the exact fragmentation the layer was meant to remove.
- **Recommendation:** Sweep remaining empty states → `EmptyStateText`; add a `SubsectionHeading` (h3) to `Typography.tsx` and adopt it; route ad-hoc card surfaces through `DashboardCard` where appropriate.
- **Impact:** Single source of truth actually enforced; easier onboarding.

---

## Medium Priority

### M1 — Mixed icon systems (MUI icons + emoji/glyphs)
- **Files:** `sidebar.tsx:39` (`◆` logo), `objectives/page.tsx:94` & `objective-assessment-card.tsx:105` (`🔒`), `hero-banner.tsx:35,51` (`☀`,`📈`), `stat-tile.tsx` (`▲/▼`), `status-chip` dot — alongside `@mui/icons-material` (10 imports).
- **Issue:** Two visual languages for iconography; emoji render inconsistently across OS/browser and are announced literally by screen readers.
- **Why:** Visual inconsistency + a11y noise.
- **Recommendation:** Standardize on `@mui/icons-material`; where emoji are intentional (decorative), wrap in a span with `aria-hidden`. Replace the `◆` logo with an SVG/icon.
- **Impact:** Consistent icon rendering and cleaner assistive-tech output.

### M2 — No `h1` / broken heading hierarchy
- **Files:** `topbar.tsx:49` (page title is a plain `Typography`, not `h1`); pages jump straight to `SectionHeading` (`h2`). Only 1 `h1` in the app (sign-in).
- **Issue:** Every dashboard page's top-level title is non-semantic; document outline starts at `h2`.
- **Why:** Accessibility (screen-reader navigation by heading) and SEO/semantics.
- **Recommendation:** Make the topbar page title an `h1` (variant unchanged), keep section headings as `h2`.
- **Impact:** Correct, navigable heading outline on every page.

### M3 — Hardcoded border-radius literals (+ a latent bug)
- **Files:** `hero-banner.tsx:25` & `ai-chat.tsx:96` (`"14px"`), `sidebar.tsx:70` & `sign-in-screen.tsx:106` (`"9px"`), `app-dialog.tsx:34` (`"16px"`); `apply-template-dialog.tsx:141` & `team-dialog.tsx:120` use `borderRadius: 1`.
- **Issue:** `"14px"`/`"9px"` duplicate theme tokens (`shape.borderRadius` / button radius) as string literals. **Bug:** with `shape.borderRadius: 14`, `borderRadius: 1` in `sx` resolves to **14px**, not the intended small inset.
- **Why:** Token drift; the `borderRadius:1` sites almost certainly intend ~4px, not a full card radius.
- **Recommendation:** Use `theme.shape.borderRadius` / a `RADIUS` token for the 14/9 cases; replace `borderRadius: 1` with an explicit `"4px"` (or a token) at the two dialog inset boxes.
- **Impact:** Consistent radii; fixes an unintended-radius rendering issue.

### M4 — Charts are invisible to assistive tech
- **Files:** `charts/{donut,bar-chart,insight-bar,sparkline}.tsx` (≈0 `role`/`aria`/`title`).
- **Issue:** Data viz conveys information with zero text alternative.
- **Why:** Screen-reader users get nothing from KPI/status charts.
- **Recommendation:** Add `role="img"` + `aria-label` summarizing the data (e.g. "On track 60%, At risk 25%…"), or a visually-hidden data list.
- **Impact:** Charts become accessible without visual redesign.

### M5 — `useToast` is a blocking modal, not a toast
- **Files:** `app/components/ui/app-dialog.tsx:52-86`.
- **Issue:** `useToast` renders a full `AppDialog` requiring an "OK" click; there is no transient notification system.
- **Why:** Wrong MUI pattern — transient feedback should not block; interrupts flow.
- **Recommendation:** Introduce a `Snackbar`-based toast (MUI `Snackbar` + `Alert`), keep the modal only for true confirmations. Rename accordingly.
- **Impact:** Non-blocking feedback; correct UX pattern.

### M6 — No loading states / async scaffolding
- **Files:** app-wide (0 `Skeleton`/`CircularProgress`/`isLoading`).
- **Issue:** All data is synchronous mock; there is no loading treatment anywhere.
- **Why:** Fine for the prototype, but wiring real data later will require retrofitting loading UI across many surfaces.
- **Recommendation:** When real data is introduced, add `Skeleton` variants for cards/tables/charts; optionally seed a shared `LoadingCard`. Not blocking while data is mock.
- **Impact:** Smooth path to real data; no jarring content pop-in.

### M7 — Hardcoded hex colors that ignore the 4-theme system
- **Files:** `app/components/ui/stars.tsx:6-7` (`#f5b301`, `#d7dae2`).
- **Issue:** Rating stars use fixed hex, not theme tokens; won't adapt across evergreen/indigo/graphite/midnight (esp. the empty color on dark themes).
- **Why:** Design-system deviation; poor contrast risk on midnight theme.
- **Recommendation:** Map to tokens (e.g. `status.amber.main` / `warning.main` for filled, `divider`/`action.disabled` for empty) or add explicit `brand` tokens.
- **Impact:** Stars respect every theme; consistent contrast.
- **Note:** `sign-in-screen.tsx` hex block is a documented, isolated 1:1 prototype port — lower concern, but worth eventually tokenizing.

---

## Low Priority

### L1 — Chip family hardcodes size/weight
- **Files:** `badge.tsx:24-25`, `tag.tsx:19-20` (`fontSize:12, fontWeight:600`).
- **Recommendation:** Use the `interSemiBoldUpper`/`subtitle2` variant tokens.
- **Impact:** One fewer inline-typography source.

### L2 — Brand acronym likely a typo
- **Files:** `sidebar.tsx:42` — "Objective Monitoring System **(OBS)**" (branch is `oms-v3`; expected **OMS**).
- **Recommendation:** Confirm intended acronym; fix if typo.
- **Impact:** Brand correctness.

### L3 — Misc hardcoded values in theme-switcher
- **Files:** `theme-switcher.tsx:68` (`rgba(0,0,0,.08)` inset shadow), `:71,74` (fontSize 13/16).
- **Recommendation:** Tokenize shadow; use variants for text.
- **Impact:** Minor consistency.

### L4 — Emoji trend arrows in StatTile
- **Files:** `stat-tile.tsx` (`▲/▼`).
- **Recommendation:** Use `ArrowDropUp/Down` icons with `aria-label`; keeps trend semantics.
- **Impact:** Consistent icons + a11y.

### L5 — Dialog radius as a literal
- **Files:** `app-dialog.tsx:34` (`"16px"`, documented intentional).
- **Recommendation:** Promote to a `DIALOG_RADIUS` token so the intent is centralized.
- **Impact:** Cosmetic consistency.

### L6 — No error-state UI pattern
- **Files:** app-wide (validation exists in dialogs; no error boundaries / error states).
- **Recommendation:** Add a shared error/empty pattern when real data lands; low while mock.
- **Impact:** Resilience once wired to services.

---

## Top 10 improvements (greatest overall impact)

1. **Resolve charts vs ApexCharts** (H1) — kill the doc/code contradiction; pick CSS-charts-formalized or migrate.
2. **Abstract the row/space-between layout** into `Stack` presets (H2) — biggest duplication win.
3. **Replace hardcoded typography with variants** (H3) — enforce the type scale.
4. **Finish adopting `lib/theme/components`** (H5) — empty states, h3 headings, surfaces.
5. **Wrap tables in `TableContainer`** (H4) — fixes mobile overflow.
6. **Standardize the icon system** (M1) — MUI icons + `aria-hidden` decorative emoji.
7. **Add page `h1` / fix heading hierarchy** (M2).
8. **Tokenize border-radius + fix the `borderRadius:1` bug** (M3).
9. **Add chart a11y** (`role="img"` + summary) (M4).
10. **Replace modal "toast" with a `Snackbar`** (M5).

## Open questions
- ApexCharts: adopt, or drop the mandate and formalize CSS charts? (drives H1)
- Is "(OBS)" intentional or a typo for "OMS"? (L2)
- Is real (async) data coming? Determines urgency of loading/error states (M6, L6).
