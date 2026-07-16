# Objectives parity audit — app vs prototype (commit ba5e8f5)

Scope: employee "My Objectives" + shared objective UI. Prototype in
`prototype/Team_Titan_prototype/admin-oms/`. Format: [STATUS] item — evidence — needed.

## OKR key results
- [DONE] KR render on card (read-only) — `key-result-list.tsx:31`, wired non-editable at `objective-assessment-card.tsx:138`. Matches prototype (`objective-okr.js:34` calls `krSelfList(o,false)` — card KRs read-only there too).
- [DONE] KR progress math (current−start)/(target−start) clamped, descending metrics — `lib/data/okr.ts:11` == `objective-okr.js:42`.
- [DONE] Owner KR editor dialog (add/remove, seed, preserve managerScore) — `key-results-dialog.tsx:32` ports `editKRs` (`objective-okr.js:147`). Wired via page `setKeyResults` → re-derives managerPercent (`objectives-session-provider.tsx:214`).
- [DONE] KR current-value inline edit inside Self-Eval modal — `self-eval-dialog.tsx:97` (KeyResultList editable), committed together on save `objective-assessment-card.tsx:80`.

## Leader per-KR scoring → managerPercent rollup
- [DONE] Per-KR Mgr% inputs, validate 0–100 for every KR, roll up avg — `member-objectives.tsx:30` (KrManagerScoreRow), `:81` validation == `saveManagerEval` (`objective-okr.js:121`). Wired `feedback/page.tsx:88` `setManagerScores` → `deriveManagerPercent` (`okr.ts:23`, `objectives-session-provider.tsx:249`). Fallback objective-level % when no KRs (`member-objectives.tsx:137`). NOTE: lives on Feedback page, not My Objectives (matches prototype `memberEvalCard`).

## Evidence & Measurement panel (leader-gated)
- [DONE] Collapsible panel on card + expanded block in detail — `objective-evidence-panel.tsx:43` (collapsible/`collapsible=false`) ports `ObjEvidence.panel`/`.block`.
- [DONE] Definition grid (measured / expected / sources / notes) + collected items with curated badge — `:57`–`:129`.
- [DONE] Leader-only edit gating (`role==='leader'`) — passed at `objective-assessment-card.tsx:206`; == `canEdit()` (`objective-evidence.js:42`).
- [DONE] Attach-evidence dialog (source select + text) — `attach-evidence-dialog.tsx:28` ports `openAttach`.
- [DONE] Edit-requirements dialog (measured/expected/sources multi/notes) — `edit-evidence-requirements-dialog.tsx:36` ports `openEditDef`.
- [DONE] Curate/uncurate + remove item — `objective-evidence-panel.tsx:118`, provider `:175`/`:188`/`:196`.

## Proof of Output
- [DONE] Panel only when requiresProof; badge attached/required; owner add/remove — `objective-proof-panel.tsx:30` ports `ObjProof.panel`.
- [DONE] Submit dialog link/image toggle, image via `URL.createObjectURL` — `submit-proof-dialog.tsx:29` ports `openSubmit`.
- [DONE] Gates self-score=100% when proof required & missing — `self-eval-dialog.tsx:51` == `views-objectives.js:285` (`ObjProof.has`).

## Self-eval / panels / mission
- [DONE] Self-Eval modal (pct + report + KR currents) — `self-eval-dialog.tsx`.
- [DONE] Collapsible Self / Manager panels, self open by default, lock note after mgr eval — `objective-assessment-card.tsx:109`,`:161`,`:151`. `isSelfEditable` lock == prototype `canEdit` (`objective-status.ts:20`).
- [DONE] Mission edit-behind-button, current-period only, save/cancel — `objectives/page.tsx:167`–`199`.

## ObjForm shared fields
- [DONE] weight / focusAreas multi / requiresProof reused in create-personal + create-org + template-builder — `objective-form-fields.tsx:45` consumed by `create-objective-dialog.tsx:54`, `create-org-objective-dialog.tsx:59`, `template-builder-dialog.tsx:131`.
- [PARTIAL] Focus-area control — app uses MUI `Select multiple` w/ chips vs prototype custom chip dropdown (`objective-form.js`). Functionally equivalent; not pixel-identical (styling only).

## Final score / detail / periods / caps / empty
- [DONE] Final Overall Score = simple avg of objAchieved — `objectives/page.tsx:77`, `final-score-card.tsx` == `overallScoreCard` (`views-objectives.js:68`).
- [DONE] Objective detail dialog (category/period, self, manager, KRs w/ mgr score, proof, evidence) — `objective-detail-dialog.tsx`, used `feedback/page.tsx:228`.
- [DONE] Period/half-year selector: stepper + select + guarded "+ New half-year" confirm dialog + disabled reason + closed-period read-only banner — `period-selector.tsx:32`, `objectives/page.tsx:147`,`:161`.
- [DONE] Personal(5)/Org(3) caps, disabled add button — `objectives/page.tsx:92`,`:228`; `LIMITS` (`objectives.ts:29`).
- [DONE] Empty states — `objectives/page.tsx:110`,`:238`.

## GAPS

- [MISSING] Archived objectives + Restore + collapsible "Archived (n)" section + per-card Archive button. Prototype: card 🗄 archive btn (`views-objectives.js:56`), `archivedRow` (`:84`), restore + toggle (`:196`–`206`), `mine` EXCLUDES archived and builds `archived` list (`:110`–`111`), seeded archived obj (`mock-data.js:88`). App: `objectives/page.tsx` has none; `objectivesByOwner` does NOT filter archived (`selectors.ts:14`); no archive/restore/toggle mutators in provider; `Objective.archived` field exists (`types.ts:83`) but UNUSED in objectives UI (only `apply-template-dialog.tsx:83` reads it); no archived seed in `objectives.ts`. Consequence: Final Score & sections would include archived once archiving exists (page `mine` unfiltered, `:72`). NEEDED: add archive/restore mutators + Archived section + archive button + filter `mine`, seed one archived objective.

- [MISSING] Target date. Prototype: `o.targetDate`, card subtitle "🎯 Target {targetDate|periodEnd(period)}" (`views-objectives.js:50`,`:53`), create-personal "Target date" input defaulting to half-year end (`:243`,`:254`), detail head shows target (`:313`), `UI.periodEnd` (`app.js:58`). App: no `targetDate` on `Objective` type; card shows only period (`objective-assessment-card.tsx:95` `hint={objective.period}`); create dialog has no target field (`create-objective-dialog.tsx`); detail dialog shows category+period only, no target (`objective-detail-dialog.tsx:44`); no `periodEnd` helper anywhere. NEEDED: add `targetDate` field + periodEnd fallback + card/detail display + create-dialog date input.

- [PARTIAL] Self summary / null self-percent. Prototype shows "Not evaluated yet" when `selfPercent==null` and allows empty self% in modal (`views-objectives.js:25`, `:277`). App seeds `selfPercent` as number (0), always renders "{n}% · self-assessed" (`objective-assessment-card.tsx:77`) and coerces modal input to 0 (`self-eval-dialog.tsx:50`). Divergent label for never-evaluated objectives; low impact (objAchieved handles both).

- [PARTIAL] Create-personal count hint. Prototype shows "X of 5 personal objectives used for {period}" inside the modal (`views-objectives.js:244`). App omits it (`create-objective-dialog.tsx`); cap still enforced via disabled button. Cosmetic.

## TOP GAPS (most important first)
1. [HIGH] Archived objectives / Restore / Archived section / per-card Archive button — entirely absent; field exists but no UI, mutators, filtering, or seed.
2. [MEDIUM] Target date — no `targetDate` field, no card/detail "🎯 Target" display, no create-dialog input, no periodEnd fallback.
3. [LOW] Never-evaluated self label ("Not evaluated yet") + nullable self% not preserved (app forces 0%).
4. [LOW] Create-personal modal missing the "X of 5 used" count hint.
5. [LOW] Focus-area control is MUI multiselect vs prototype custom chip dropdown (styling only, behavior equivalent).

## Unresolved questions
- Is dropping archived/target-date intentional scope reduction, or an oversight? Both are fully built in the latest prototype and referenced by the shared `Objective` shape (archived field already present).
