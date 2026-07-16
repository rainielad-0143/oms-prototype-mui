# Phase 03 — Objectives: OKR + Evidence + My-Feedback fold-in

**Owner:** Nico · **Gates:** after P01 · **Biggest UI phase**

## Prototype sources
`admin-oms/objective-okr.js`, `objective-evidence.js`, `views-objectives.js` (+27), `views-reviews.js` (−85, leader feedback-on-objective flow).

## Feature 1 — Key Results (OKR)
- **Owner card** (`objective-assessment-card.tsx`): below the manual self %, render KR list — each KR: title, `current / target unit · progress%`, progress bar (reuse `progress-bar.tsx`). Owner edits `current` inline + "Edit key results" opens a KR editor dialog.
- **Detail modal** (`objective-detail-dialog.tsx`): read-only KR block (+ `mgr %` when scored).
- **Leader scoring**: per-KR manager % inputs (in the leader feedback/review surface); on save, roll up `managerPercent = deriveManagerPercent()` (P01 logic).
- New: `create-objective-dialog.tsx` gains optional KR seeding, OR a dedicated `key-results-dialog.tsx` (create/edit/remove KRs). Reuse `check-list.tsx`, `AppDialog`, MUI `TextField`.

## Feature 2 — Evidence & Measurement (per objective)
- Replaces the deleted Evidence Review page. Fields: `measurement`, `evidenceExpected`, `evidenceSources[]`, `evidenceNotes`, `evidence[]`.
- **Objective card**: collapsible "Evidence & Measurement (n)" panel (MUI `Accordion`/`Collapse`) — definition grid + collected items (curate/remove) + leader controls ("Edit requirements", "+ Attach evidence").
- **Detail modal**: expanded evidence block.
- **Leader-only editing**; all roles read. Reuse `Badge` (Curated/Uncurated), `Tag` (source), `AppDialog` for attach + edit-requirements dialogs.
- Migrate reusable bits from the old `evidence-review/` components (attach-evidence-dialog, evidence-table logic) into per-objective components, then delete the old ones.

## Feature 3 — Fold "My Feedback" into "My Objectives"
- The employee's self-assessment + received manager feedback (old `my-feedback/` page) now lives on the Objectives page / objective cards. Reuse existing `feedback-editor.tsx`/`member-objectives.tsx` pieces where they map; delete `my-feedback`-only components after.

## Files
- Modify: `objective-assessment-card.tsx`, `objective-detail-dialog.tsx`, `create-objective-dialog.tsx`, `app/(dashboard)/objectives/page.tsx`, `objectives-session-provider` (KR/evidence mutations: setKrCurrent, saveManagerEval, attachEvidence, curate, editRequirements, editKRs)
- Create: `key-results-dialog.tsx`, `objective-evidence-panel.tsx`, `attach-evidence-dialog.tsx` (moved), `edit-evidence-requirements-dialog.tsx`
- Delete (after move): `app/components/evidence-review/*`

## Reusable-styling note
KR progress row (label + `cur/target · %` + bar) repeats per KR → candidate local component `key-result-row.tsx` (feature-local). Only promote to `lib/theme/components` if reused outside objectives. Evidence panel is feature-specific → keep local.

## Todo
- [ ] KR render (card + detail) + owner inline edit + KR editor dialog
- [ ] Leader per-KR scoring → managerPercent rollup
- [ ] Evidence panel + attach/edit-requirements dialogs (leader-gated)
- [ ] Fold My-Feedback content into objectives
- [ ] Provider mutations; delete old evidence-review components
- [ ] `npx tsc --noEmit` + `npx next build`

## Success criteria
Objectives page shows KRs + evidence per prototype; leader scores per-KR and objective % rolls up; My Feedback reachable from Objectives; self-lock still driven by `managerPercent`; visually matches prototype.

---

## Delta v2 additions (`1eaa8c4..82c761f`)
Prototype sources: `objective-form.js` (NEW), `objective-proof.js` (NEW), `objective-okr.js` (`krEditRows`/`commitCurrents`), `views-objectives.js`, `views-reviews.js` (create-org form).

### Feature 4 — Shared create-objective form (`ObjForm`)
- One shared field set used by **every** create-objective modal (Personal, Organization, Template item): Title · Description · **Weight/Measurement** (text) · **Focus Area** (multi-select chips dropdown: GitHub/Backlog/Peer Review) · **"Needs proof of output"** checkbox.
- Objective gains `weight: string`, `focusAreas: string[]`, `requiresProof: boolean` (P01 addendum). MUI: reuse `AppDialog`, `TextField`; Focus Area → MUI `Select multiple` + `Chip` (reuse `Chip.tsx`) or `Autocomplete`.
- New local component: `objective-form-fields.tsx` (presentational field set, reused across create dialogs).

### Feature 5 — Proof of Output (`objective-proof.js`)
- Per-objective panel, rendered **only when `requiresProof`**. Owner submits **link** (URL + optional label) or **image** (file → in-memory object URL). Leader sees it read-only in detail modal.
- **Hard gate:** self-eval cannot save `selfPercent === 100` while `requiresProof && proofs.length === 0`.
- Badge: "Proof attached" (green) / "Proof required" (red). New local: `objective-proof-panel.tsx` + `submit-proof-dialog.tsx` (link/image toggle).

### Feature 6 — Objectives UX rework
- Self & Manager evaluation → **collapsible panels** (`Accordion`/`Collapse`) on the card, read-only until acted on.
- Self-assessment edited in a **modal** (`openSelfEval`): Achieved % + report + per-KR current-value inputs together (replaces inline `data-self-pct`/`data-self-report` fields). "Evaluate" button opens it.
- **Mission statement** → read-only with an **✎ Edit** button (GitHub-PR style); editing swaps to a single-line input + Save/Cancel (was always-open textarea). Current half-year only.
- Template-apply / create-org now seed `weight`/`focusAreas`/`requiresProof`.

### Todo (v2)
- [ ] `objective-form-fields.tsx` (Title/Desc/Weight/FocusArea multi/needs-proof) + wire into create-personal & create-org dialogs
- [ ] Objective type/provider: `+ weight, focusAreas, requiresProof, proofs[]`
- [ ] Proof panel + submit dialog (link/image); 100%-gate in self-eval save
- [ ] Self-eval modal (pct + report + KR currents); collapsible self/mgr panels
- [ ] Mission edit-behind-button
- [ ] `npx tsc --noEmit` + `npx next build`
