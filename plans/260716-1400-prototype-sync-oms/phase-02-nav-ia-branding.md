# Phase 02 — Navigation, IA & Branding

**Owner:** Nico · **Gates:** after P01

## Prototype sources
`admin-oms/index.html` (shell + nav), `app.js` (route guards + VIEW_TITLES), `login.html` (+7), `assets/oms-logo.*`.

## Changes
### Nav (`app/components/layout/nav-config.ts`, `sidebar.tsx`)
- Remove nav items: **My Feedback**, **Evidence Review**.
- New order: Analytics · Objectives · AI Assistant · Peer Review · Reports · `[leader-only divider]` · Feedback · Admin.
- Add a leader-only divider before Feedback (only Feedback + Admin are leader-only now).

### Route removal (destructive)
- Delete `app/(dashboard)/my-feedback/` and `app/(dashboard)/evidence-review/` (page + folder).
- Delete now-orphaned components after P03/P04 confirm reuse: `app/components/evidence-review/*` (evidence moves onto objectives — verify nothing else imports), and reconcile `app/components/feedback/*` (My Feedback content folds into Objectives — see P03).

### Route guards (`app/components/layout/app-shell.tsx`)
- Employees hitting `/feedback` or `/admin` → redirect to `/objectives` (was `/my-feedback` / `/analytics`).
- Remove the `/evidence-review` and `/my-feedback` guards (routes gone).

### Branding
- `sidebar.tsx`: replace `◆` brand-mark with the OMS "colony" SVG (from `index.html`, `fill=currentColor`); name → **"SUN* PH Objective Management System (OMS)"**.
- Topbar/page title source `VIEW_TITLES` — ensure titles match (`My Objectives`, `Peer Review`, `Reports`, `Feedback`, `Admin`, `Analytics`, `AI Assistant`).
- App metadata: `app/layout.tsx` (or root metadata) `title` → "SUN* PH Objective Management System (OMS)"; add favicon (inline SVG data-URI from prototype, or `public/` asset).
- `sign-in-screen.tsx`: apply login branding delta (login.html +7 — logo/name).

## Reusable-styling note
The OMS logo mark is used in sidebar (+ maybe login/topbar). Extract a small `OmsLogo` presentational component (SVG, `currentColor`) under `app/components/layout/` — NOT a styled primitive. Do not hardcode brand colors; SVG uses `currentColor`.

## Todo
- [ ] Update `nav-config.ts` (items, order, leaderOnly, divider marker)
- [ ] Sidebar: divider render + OMS logo + name
- [ ] Delete `my-feedback/` + `evidence-review/` routes
- [ ] Update `app-shell.tsx` guards
- [ ] App metadata title + favicon; login branding
- [ ] `npx next build` — all routes compile, removed routes 404, nav renders per role

## Success criteria
Nav matches prototype for both roles; deleted routes gone; brand reads "OMS"; build passes; no dead imports.

## Risk
Deleting routes before P03/P04 resurface their content → sequence P02 nav/branding first, but defer deleting `feedback/*`/`evidence-review/*` **components** until P03/P04 land (avoid losing referenced UI). Route folders can go now.

---

## Delta v2 patch (`1eaa8c4..82c761f`) — re-open P02
Prototype sources: `index.html`, `login.html` (logo/brand), `app.js` (Reports guard), `styles.css` `.brand-*`, `assets/oms-logo-mark.png` + `-64.png`.

- **Logo → PNG.** Replace the inline OMS SVG mark with `assets/oms-logo-mark.png`. Copy both PNGs into `public/` (e.g. `public/oms-logo-mark.png`, `oms-logo-mark-64.png`); the `OmsLogo` component becomes an `<img>` (or Next `<Image>`) instead of SVG. Favicon → the 64px PNG (`app/layout.tsx` metadata `icons`).
- **Brand text restructure.** Sidebar brand becomes: mark + stacked text — **"SUN* OMS"** (word) over **"PH Objective Management System"** (subtitle). Login keeps full name "SUN* PH Objective Management System (OMS)".
- **Reports → leader-only + reorder.** `app.js` now gates `reports` with `feedback`/`admin` (leader-only) and bounces employees off it. New nav order: Analytics · Objectives · AI Assistant · Peer Review · `[leader divider]` · Feedback · **Reports** · Admin. Update `nav-config.ts` (`reports` gets `leaderOnly: true`, moved after Feedback) + `app-shell.tsx` guard.

### Todo (v2)
- [ ] Copy PNG assets into `public/`; `OmsLogo` → img; favicon → PNG
- [ ] Sidebar brand: "SUN* OMS" wordmark + subtitle
- [ ] `nav-config.ts`: Reports `leaderOnly` + reorder below Feedback; `app-shell.tsx` guard adds `/reports`
- [ ] `npx next build` — nav order/role-gating matches prototype
