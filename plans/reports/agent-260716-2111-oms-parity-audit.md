# OMS Prototype-Parity Audit (app vs admin-oms @ 82c761f)

Audited app `app/` + `lib/` against prototype `prototype/Team_Titan_prototype/admin-oms/` (working tree = 82c761f).
`npx tsc --noEmit` → clean (exit 0). Plan status table is STALE: P03/P04/P05 are essentially built; only P06 has real gaps.

---

## Phase 02 — Nav / IA / Branding  → DONE

- [DONE] PNG logo — `app/components/layout/oms-logo.tsx:15-24` renders `/oms-logo-mark.png` (`<img>`). Both PNGs present in `public/` (`oms-logo-mark.png`, `oms-logo-mark-64.png`).
- [DONE] "SUN* OMS" wordmark + subtitle — `sidebar.tsx:41-43` ("SUN* OMS" over "PH Objective Management System"). Matches prototype `index.html:26-27`.
- [DONE] PNG favicon — `app/layout.tsx:15-17` `icons.icon: /oms-logo-mark-64.png`. Old `app/icon.svg` deleted (git `D`).
- [DONE] Login full name — `sign-in-screen.tsx:74` "SUN* PH Objective Management System (OMS)" + `OmsLogo`.
- [DONE] Reports leader-only + reorder — `nav-config.ts:31-33` order Analytics·Objectives·AI·Peer·Feedback(divider,leaderOnly)·Reports(leaderOnly)·Admin. Matches `index.html` + `app.js:287,294`.
- [DONE] Guards — `app-shell.tsx:54,66` bounce employees off `/feedback` `/admin` `/reports`. `my-feedback/` + `evidence-review/` routes deleted (absent under `app/(dashboard)/`).

## Phase 03 — Objectives (OKR + Evidence + fold-in)  → DONE except final-score card

- [DONE] KR render + owner inline edit + editor dialog — `key-result-list.tsx` (progress bar, cur/target·%, editable current), `key-results-dialog.tsx`; card wires `onEditKeyResults` `objective-assessment-card.tsx:144-147`.
- [DONE] Leader per-KR scoring → managerPercent rollup — `member-objectives.tsx:30-59` `KrManagerScoreRow` + `onSaveKeyResultScores`.
- [DONE] Per-objective evidence panel + attach/edit-requirements dialogs (leader-gated) — `objective-evidence-panel.tsx` (canEdit=role==="leader" `objective-assessment-card.tsx:206`), `attach-evidence-dialog.tsx`, `edit-evidence-requirements-dialog.tsx`. Old `app/components/evidence-review/*` deleted (git `D`).
- [DONE] Proof of Output + submit dialog, 100% gate — `objective-proof-panel.tsx` (renders only if `requiresProof`, green/red badge), `submit-proof-dialog.tsx` (link/image). Gate in `self-eval-dialog.tsx:50-55` blocks save when `pct===100 && requiresProof && proofs.length===0`. Faithful to `objective-proof.js`.
- [DONE] Self-eval modal (pct + report + per-KR currents together) — `self-eval-dialog.tsx`; opened by "✎ Evaluate" `objective-assessment-card.tsx:141`.
- [DONE] Collapsible self/mgr panels — Accordions `objective-assessment-card.tsx:109-195`.
- [DONE] Mission edit-behind-button — `page.tsx:160-191` read-only + "✎ Edit" → input + Save/Cancel; current half-year only.
- [DONE] ObjForm shared fields wired — `objective-form-fields.tsx` (Title/Desc/Weight/FocusArea multi-Select+Chip/requiresProof) used by `create-objective-dialog.tsx:54`, `create-org-objective-dialog.tsx:59`, `template-builder-dialog.tsx:131`. Types carry `weight/focusAreas/requiresProof/proofs` (`lib/types.ts:85-91`).
- [DONE] My-Feedback folded into objectives — self+manager evaluation now live on objective cards; `my-feedback/` route + components gone.
- [DONE] Detail dialog reads KR (`showManagerScore`) + proof (read-only) + evidence — `objective-detail-dialog.tsx:79-98`.
- [PARTIAL] Final Overall Score card — `app/(dashboard)/objectives/page.tsx:194-199` hardcodes `score={71} status="On Track"`. Prototype `views-objectives.js:67-80` COMPUTES it: `round(avg(objAchieved(o)))` over the user's objectives, derived `pctStatus`, and hint "computed from N objectives". Needs: compute from `mine`/`objAchieved` + `pctStatus`, drop hardcoded literals.

## Phase 04 — Peer Review (assignment-driven, v2)  → DONE

- [DONE] Cycle-scoped assignment model on `lib/data/peer-assignments.ts` + new `peer-review-session-provider.tsx`; `assignmentsForLeader` used `peer-review/page.tsx:46-49`.
- [DONE] Employee = To Review only, no tab switcher — tab group renders only `role==="leader"` (`page.tsx:64-79`); employee gets bare `ToReviewTab`.
- [DONE] Completed cards = status badge, no scores — `review-done-card.tsx` renders only a "Completed" badge (no rating). Matches v2 confidentiality.
- [DONE] Write-review = template criteria stars + snapshot on submit — `write-review-dialog.tsx:48` `scores = CRITERIA.map(c => ({label,rating}))` snapshotted; all-criteria-required guard.
- [DONE] Leader Assignments grid Result/Progress/Status — `assignments-tab.tsx:165-173` cols Employee·Project(s)·Result·Progress·Status; `assignment-row.tsx:42` Result = anon avg (`Stars`+`x.x`, "Awaiting results" until any complete).
- [DONE] Expand → reviewer status (anon) + per-criterion anon breakdown — `assignment-detail.tsx:25-40` avg per template criterion; reviewer list shows status badge only.
- [DONE] Filters popover deferred-apply + active chips + live search — `assignment-filter-bar.tsx` (draft state, commit only on Apply `handleApply:62-66`, "Filtered by" chips `73-89`, live search immediate `97`), `assignment-filter-popover.tsx`. Cycle lives inside popover on Assignments; top cycle bar only on To Review (`page.tsx:60,81`).
- [DONE] Request-based components deleted — `about-me-tab.tsx`, `my-requests-tab.tsx`, `request-review-dialog.tsx` all git `D`.

## Phase 05 — Admin (Connectors + Evaluator + Templates)  → DONE

- [DONE] Connectors tab card grid + empty state — `connectors-tab.tsx:46-49` `repeat(auto-fill,minmax(240px,1fr))`, category Tag, monospace URL, Connected/Disconnected badge, tool tags, last-sync, Configure + Connect/Disconnect; `EmptyStateText` fallback. Tab registered `admin/page.tsx:39,261`.
- [DONE] Connector dialog add/configure + validation — `connector-dialog.tsx:49-58` requires name + MCP URL; name locked on edit; token password; tools comma-split. Connect/disconnect toggles status + lastSync + toast (`admin/page.tsx:189-197`). `lib/data/connectors.ts` present.
- [DONE] Users Evaluator column + Assign Evaluator — `users-tab.tsx:70-82` renders `u.evaluators[]` as Tags (or "—"), row action "Assign Evaluator" (`:89-99`). `assign-evaluator-dialog.tsx` = active-leader checkbox multi-select excluding self. Old `manage-user-dialog.tsx` deleted (git `D`). `Employee.evaluators?` `lib/types.ts:39`.
- [DONE] Templates org-only — `templates-tab.tsx` columns Template·Objectives only (no Cadence, no per-item Category). Builder/apply use ObjForm; `TemplateItem` carries `weight/focusAreas/requiresProof` (`lib/types.ts:346-348`), no `category`.

## Phase 06 — Polish / Verify / Gitlink  → PARTIAL (2 gaps)

- [MISSING] AI copy delta — `app/components/ai/ai-chat.tsx:24,26` still say "**OBS** AI assistant" (x2). Prototype `views-ai.js` (53032c0..82c761f) changed both to "**OMS** AI assistant". Needs: replace "OBS" → "OMS" on both lines.
- [DONE (via components)] styles.css deltas — new `.brand-*`, `.nav-divider`, `.filter-*`, `.of-select*` (focus-area multi-select), `.proof-*` rules are all realized through MUI components + theme tokens (sidebar brand, nav `Divider`, filter Popover/Chips, focus-area `Select`+`Chip`, proof panel). No hardcoded colors introduced; no new theme token strictly required.
- [MISSING] Gitlink bump — index still records `prototype/Team_Titan_prototype` @ `53032c0` (`git ls-files -s`), working tree submodule at `82c761f`. Pointer not staged/committed. Needs: stage the gitlink move to 82c761f (plan text says 1eaa8c4 but real synced target is 82c761f).
- [DONE] tsc clean. (`next build` not executed here; tsc passed.)

---

## TOP GAPS TO CLOSE (ordered)

1. **AI greeting copy** — `app/components/ai/ai-chat.tsx:24,26`: "OBS AI assistant" → "OMS AI assistant" (both leader + employee constants). Trivial, user-visible, only concrete P06 code gap.
2. **Final Overall Score is hardcoded** — `app/(dashboard)/objectives/page.tsx:194-199` (`score={71}`, `status="On Track"`). Compute as `round(avg(objAchieved(o)))` over the viewed user's objectives + `pctStatus`, per prototype `views-objectives.js:67-80`; also reflect the "computed from N objectives" count. Only functional divergence found in P03/P04/P05.
3. **Gitlink pointer** — bump tracked submodule commit to `82c761f` so the parent repo records the synced prototype.

## Unresolved questions

- Final Overall Score: is 71/"On Track" an intentional demo placeholder, or should it compute? Prototype computes it; flag before "fixing" if placeholder was deliberate.
- P06 says bump gitlink to `1eaa8c4`, but the audited/synced prototype is `82c761f`. Confirm target commit for the bump (assume 82c761f).
- `next build` was not run (tsc only). Recommend one build pass before sign-off (removed routes 404, responsive check) per P06 todo.
