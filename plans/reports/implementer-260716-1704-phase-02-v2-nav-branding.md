# Phase 02 v2 — Delta patch (nav/branding) implementation report

## Scope
Delta v2 patch section of `plans/260716-1400-prototype-sync-oms/phase-02-nav-ia-branding.md` only: PNG logo, brand text restructure, Reports leader-only + reorder.

## Files changed
- `public/oms-logo-mark.png` (new, copied from prototype assets)
- `public/oms-logo-mark-64.png` (new, copied from prototype assets)
- `app/components/layout/oms-logo.tsx` — rewritten from inline SVG (`SvgIcon`) to a `Box component="img"` rendering `/oms-logo-mark.png`; API changed from `SvgIconProps` passthrough to `{ size?: number; sx?: BoxProps["sx"] }` (size in px, default 40)
- `app/components/layout/sidebar.tsx` — brand block restructured: `OmsLogo size={40}` + stacked `Stack` with "SUN* OMS" (700/15px) over "PH Objective Management System" (11px, `text.secondary`); row now centered per prototype `.brand`
- `app/components/sign-in-screen.tsx` — swapped `OmsLogo` usage to `size={104}` (matches prototype `.auth-logo .brand-mark img` 104px); full name text left untouched
- `app/components/layout/nav-config.ts` — `Reports` now `leaderOnly: true`, moved after `Feedback` (new order: Analytics · My Objectives · AI Assistant · Peer Review · [divider] Feedback · Reports · Admin); updated header comment
- `app/components/layout/app-shell.tsx` — both route-guard checks (redirect effect + hydration-gate render check) extended to include `/reports` alongside `/feedback` and `/admin`
- `app/layout.tsx` — added `metadata.icons.icon = "/oms-logo-mark-64.png"`
- `app/icon.svg` — **deleted**. Not in the original file list, but necessary: this was the old branded favicon (Next.js file-convention icon, added in the first P02 pass, colored to match the inline SVG mark this patch replaces). Next.js file-based icons take precedence over `metadata.icons`, so leaving it in place would have silently kept the old SVG favicon despite the `layout.tsx` change. Verified via build output: `/icon.svg` route disappeared after deletion, and `next build` still passes clean with the PNG favicon wired through `metadata.icons`. Did not touch `app/favicon.ico` (stock, unbranded default, unrelated to this patch).

## Verification
- `npx tsc --noEmit` — clean, no errors
- `npx next build` — compiles successfully, all routes prerender (`/`, `/admin`, `/ai`, `/analytics`, `/feedback`, `/objectives`, `/peer-review`, `/reports`), no `/icon.svg` route in final output

## Notes / deviations
- `OmsLogo`'s prop API changed (`fontSize`/`color` via `SvgIconProps` → `size`/`sx`) since it's no longer an `SvgIcon`. Both call sites (sidebar, sign-in-screen) updated accordingly — no other usages found (`grep -rn "OmsLogo" app/`).
- Deleted `app/icon.svg` (see above) — outside the literal 3-file-change list but required to actually deliver "favicon → PNG"; flagging per file-ownership rules.

**Status:** DONE
**Summary:** PNG logo wired into sidebar (40px) and login (104px) via a rewritten `OmsLogo`, sidebar brand restructured to "SUN* OMS" / "PH Objective Management System", Reports made leader-only and reordered after Feedback with the `/reports` guard added to `app-shell.tsx`, and the favicon now resolves to the 64px PNG (old branded `app/icon.svg` removed since it silently overrode `metadata.icons`). `tsc --noEmit` and `next build` both pass clean.
**Concerns/Blockers:** Deleted `app/icon.svg`, which was not in the originally scoped file list — done because Next.js file-based icons override `metadata.icons`, so the stated favicon deliverable would not have taken effect otherwise. Flagging for visibility; happy to revert if a different resolution is preferred.
