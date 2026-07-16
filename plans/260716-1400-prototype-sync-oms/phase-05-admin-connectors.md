# Phase 05 — Admin Connectors

**Owner:** Nico · **Gates:** after P01

## Prototype sources
`admin-oms/admin-connectors.js`, `views-admin.js` (Connectors tab wiring), `mock-data.js` `CONNECTORS`.

## Feature
New **Connectors** section in Admin: MCP connectors (GitHub · Backlog · Slack + custom) that OMS pulls evidence from. Leader-only (Admin already gated).
- Card grid (`repeat(auto-fill, minmax(240px,1fr))`): name + category tag, monospace MCP URL, status badge (Connected/Disconnected), tool tags, last-sync, **Configure** + **Connect/Disconnect** buttons.
- **Add connector** + **Configure** modal: name (locked on edit), category, MCP URL, auth token (password), tools (comma-separated), enable toggle. Validation: name + URL required.
- Connect/disconnect toggles `status` + sets `lastSync`; toast on change.

## Files
- Create: `app/components/admin/connectors-tab.tsx`, `connector-dialog.tsx` (add/configure)
- Modify: `app/(dashboard)/admin/page.tsx` (add "Connectors" tab), `admin-shared.tsx` if shared bits help
- Data: `lib/data/connectors.ts` (P01) + admin state/provider for connector mutations (add/update/toggle)
- Reuse: existing admin tab pattern (`departments-tab`/`teams-tab`), `Badge`, `Tag`, `AppDialog`, `DashboardCard`, MUI `TextField`/`Grid`

## Reusable-styling note
The connector **card grid** (`auto-fill minmax` responsive grid) may recur → consider a local `card-grid` layout, or a `CardGrid` styled `Box` in `lib/theme/components/Box.tsx` IF another surface needs it (admin only for now → keep local unless a second use appears). Status badge → reuse `Badge` (green/gray). Monospace URL → local `sx`, one-off.

## Todo
- [ ] `connectors-tab.tsx` card grid + empty state (`EmptyStateText`)
- [ ] `connector-dialog.tsx` add/configure with validation
- [ ] Wire connect/disconnect + toast; add tab to admin page
- [ ] Admin state for connectors
- [ ] `npx tsc --noEmit` + `npx next build`

## Success criteria
Admin shows Connectors tab (leader-only) matching prototype grid; add/configure/connect/disconnect work in-memory; token masked; responsive grid; reuses design-system components.

---

## Delta v2 changes (`1eaa8c4..82c761f`)
Prototype sources: `views-admin.js` (Users → Assign Evaluator, Templates simplified), `mock-data.js` (`evaluators[]`, template shape).

### Users tab — "Assign Evaluator" replaces "Manage User"
- Identity, role, dept, status are now **fully read-only** (Central-DB owned). OMS only assigns **evaluators**.
- Users table: **"Manager" column → "Evaluator"** — renders `u.evaluators[]` as `Tag` chips (or "—"). Row action button **"Assign Evaluator"** (was "Manage").
- Modal `openAssignEvaluator`: checkbox list of **active leaders** (excluding the user); multi-select; Save writes `u.evaluators`. Removes the old role/dept/status editing modal (`openManageUser`, `deptOptions`).
- Data: `Employee += evaluators: string[]` (P01 addendum).

### Templates tab — Organization-only
- Drop **Cadence** column + per-item **Category**. Templates are Organization-only; apply enforces only the org cap (`DB.LIMITS.organization`), seeds `category:"organization"` + `weight/focusAreas/requiresProof` (from ObjForm — see P03).
- Template builder + apply modals now use the shared **ObjForm** field set (P03).

### Todo (v2)
- [ ] Users: Evaluator column (Tag chips) + "Assign Evaluator" action; drop Manage-User modal
- [ ] `openAssignEvaluator` modal (active-leader checkbox multi-select)
- [ ] `Employee.evaluators[]` in type/data/provider
- [ ] Templates: drop cadence + item category (org-only); reuse ObjForm; org-cap only
- [ ] `npx tsc --noEmit` + `npx next build`

> Sequencing note: P05 now has two independent tracks — **Connectors** (v1) and **Evaluator/Templates** (v2). Both leader-only Admin, no overlap; can land in either order.
