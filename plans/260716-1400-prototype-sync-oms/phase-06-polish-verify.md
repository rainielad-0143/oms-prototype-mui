# Phase 06 — Styles Polish, Verification & Gitlink Bump

**Owner:** Nico + Carlo · **Gates:** after 02–05

## Prototype sources
`admin-oms/styles.css` (+17), `views-ai.js` (+4).

## Tasks
### Styles reconcile (`styles.css` +17)
- Diff `admin-oms/styles.css` and map any new tokens/rules into the theme: `nav-divider`, `ev-panel` (evidence accordion), connector grid, and any spacing/color additions.
- New values MUST route through `lib/theme` (tokens/`component-overrides`) or `lib/theme/components` — do NOT hardcode. If a new radius/shadow appears, add to `shape`/`shadows.ts`.

### AI (`views-ai.js` +4)
- Apply the trivial AI delta (label/copy tweak) to `app/components/ai/*`.

### Full verification
- `npx tsc --noEmit` clean
- `npx next build` — all routes compile, removed routes absent
- Manual visual parity pass vs prototype (both roles: employee + leader) across every page — spacing, typography, colors, radius, icons.
- Responsive check (xs/md) on: objectives (KR/evidence), peer review (cycle + assignments), admin connectors (card grid), tables.
- Confirm design-system adherence: no new hardcoded colors/typography/radius; reusable patterns live in `lib/theme/components`.

### Gitlink bump
- Stage the prototype gitlink move (`prototype/Team_Titan_prototype` → `1eaa8c4`) so the parent repo records the synced prototype commit. Commit alongside the sync (or as a dedicated `chore: bump prototype pointer to 1eaa8c4`).

## Todo
- [ ] Map `styles.css` deltas into theme (no hardcoding)
- [ ] Apply AI copy delta
- [ ] tsc + build clean
- [ ] Visual + responsive parity pass (both roles, all pages)
- [ ] Design-system adherence check
- [ ] Commit gitlink bump

## Success criteria
Every page matches the latest prototype for both roles; app builds; responsive intact; centralized theme + reusable components used correctly; parent repo records prototype `1eaa8c4`.

## Deliverables (per original request)
1. Summary of detected changes — captured in `plan.md` + Juan's analysis.
2. Updated files/components — the per-phase file lists above.
3. New reusable styling promoted — `OmsLogo` (layout), any `styles.css`-derived tokens; KR/evidence/connector patterns kept feature-local unless reused (documented per phase).
4. Remaining differences + reasons — list here at sync end (e.g. intentional deferrals).
5. Assumptions — logged in phase Open Questions.
