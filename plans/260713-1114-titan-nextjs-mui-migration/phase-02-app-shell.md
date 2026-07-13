# Phase 02 — App shell: layout, navigation, auth

**Owner:** Nico · **Priority:** P0 · **Status:** pending · **Depends on:** 01

## Goal
The shared authenticated frame (sidebar + topbar) all pages render inside, plus fake-auth
gating and the login → app handoff. Ports `index.html` shell + `app.js` router/role/theme/signout.

## Files to create
**Routes**
- `app/(dashboard)/layout.tsx` — server component rendering `<AppShell>{children}</AppShell>`.
- Placeholder `app/(dashboard)/analytics/page.tsx` etc. can be stubbed here or in their own phases; at minimum create `/analytics` so redirect target exists.

**Layout components (`app/components/layout/`)**
- `app-shell.tsx` — `"use client"`. Auth guard: on mount, if `localStorage["titan-authed"] !== "1"` → `router.replace("/")`; render nothing until checked (avoid flash). Frame: permanent `Drawer` (≥900px) + temporary `Drawer` (mobile, toggled by Topbar menu button); `<Topbar>` + `<Box component="main">` scroll container (max-width 1180, centered, padding 28 — match `.content`).
- `sidebar.tsx` — brand (◆ + "Titan"), "Workspace" eyebrow, nav `List` from `nav-config`, footer sign-out `Button` + "Prototype · dummy data". Active route via `usePathname()`. Leader-only items hidden when `role !== "leader"`.
- `topbar.tsx` — `AppBar` (elevation 0, border-bottom). Left: mobile menu button + page title (derived from pathname → title map). Right: `<ThemeSwitcher>` + `<RoleToggle>` + `<UserChip>`.
- `theme-switcher.tsx` — button showing color dot + palette name + caret; opens `Menu` listing the 4 palettes; selecting calls `setThemeId`. (Prototype cycles on click; Menu is the production-friendly equivalent — deviation noted.)
- `role-toggle.tsx` — `ToggleButtonGroup` Employee/Leader bound to `useRole()`.
- `user-chip.tsx` — `Avatar`(initials, color) + name from `useCurrentUser()`.
- `nav-config.ts` — `[{label, href, icon, leaderOnly?}]`:
  `Analytics /analytics (Insights)`, `My Objectives /objectives (TrackChanges)`, `AI Assistant /ai (AutoAwesome)`, `My Feedback /my-feedback (ThumbUpAlt)`, `Feedback /feedback (RateReview) leaderOnly`.

**Hook**
- `lib/hooks/use-current-user.ts` — `useCurrentUser()` → `CURRENT_USER[role]` from `useRole()`.

## Files to modify
- `app/page.tsx` / `app/components/sign-in-screen.tsx` — wire sign-in: capture selected role, on submit/SSO set `localStorage["titan-authed"]="1"` + `["titan-role"]`, then `router.push("/analytics")`. Add an `onSignIn(role)` prop or inline `useRouter` in the client screen. Do **not** rebuild the screen — only add the handler + role capture. Also: if already authed, redirect to `/analytics`.

## Behavior contract (from app.js)
- Nav click → route change (App Router `Link`); active state from `usePathname`.
- Role toggle → `setRole` → persists → role-aware pages recompute. Guard: employee on `/feedback` → redirect to `/my-feedback`.
- Theme switch → `setThemeId` → persists; login page also honors saved theme (provider is app-wide).
- Sign out → clear `titan-authed`, `router.push("/")`.
- Escape / overlay close handled by MUI `Dialog` natively (replaces manual modal key handling).

## Responsive (match styles.css)
- Sidebar 232px permanent ≥ 900px; below → temporary Drawer via hamburger.
- Topbar wraps controls; user name can hide < ~600px (keep avatar).

## Todo
- [ ] `nav-config.ts` + `use-current-user.ts`
- [ ] `sidebar.tsx`, `topbar.tsx`, `theme-switcher.tsx`, `role-toggle.tsx`, `user-chip.tsx`
- [ ] `app-shell.tsx` with auth guard + responsive Drawer
- [ ] `(dashboard)/layout.tsx` + `/analytics` stub
- [ ] wire sign-in handler + authed redirect
- [ ] build + tsc clean; manual: login → lands on /analytics; signout returns to /

## Success criteria
- Deep-linking `/objectives` while authed renders inside the shell; while unauthed redirects to `/`.
- Role toggle hides/shows Feedback nav and blocks `/feedback` for employees.
- Theme switch recolors the whole shell incl. Midnight dark mode; persists on reload.
- Sidebar collapses to a drawer on mobile.

## Deviations / assumptions
- Theme switcher uses a Menu (pick) instead of click-cycle.
- Auth guard is client-side (fake auth); acceptable for prototype, documented.
