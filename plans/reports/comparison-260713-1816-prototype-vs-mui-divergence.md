# Prototype ↔ MUI Divergence Audit

_Date: 2026-07-13 · Analysis only — no code changed._
_Sources: prototype submodule `Team_Titan_prototype` @ `ff9a9e1` (source of truth) vs current MUI impl (`app/`, `lib/`) after this session's OBS-sync work. Verified in-browser via headless screenshots of both._

## TL;DR

The MUI app is **functionally aligned** with the prototype's OBS model (org/personal objectives, self+manager assessment, half-year periods, per-objective feedback). The gaps are **presentational/interaction-model**, concentrated in **one screen: My Objectives**. Everything else (Login, Feedback-give, My Feedback, Analytics, AI Assistant, nav, shell) matches after the fixes applied earlier today.

Root cause of the biggest gap: the **initial** migration ("Transformed prototype to MUI components") built My Objectives as a **table** for the *old* weighted-objective model. When the prototype moved to the OBS card model, this session **mapped the new fields onto the retained table** (+ dialog editing) instead of restructuring to the prototype's new **card + inline two-column self/manager** layout. That was a reuse-driven choice, not a spec — hence the "feels different" perception.

---

## 1. Differences by area

### A. Pages — ALIGNED
Same 6 routes, same purpose: `/analytics`, `/objectives`, `/ai`, `/my-feedback`, `/feedback` (leader-only), `/` (login). No pages added or removed vs prototype. Legacy overall-score "received evaluation" screen was correctly removed (prototype dropped it too).

### B. Navigation — ALIGNED
Sidebar order identical: Analytics · My Objectives · AI Assistant · My Feedback · Feedback (leader-gated). Brand text, "Workspace" label, sign-out, "Prototype · dummy data" footnote all match.

### C. Shell / Topbar — ALIGNED (one item to verify)
Title + theme control + Employee/Leader role toggle + user chip all present and positioned as prototype. **Verify:** prototype theme control is a **cycle-on-click** button ("cycle theme options"); confirm the MUI one behaves the same (cycle vs dropdown) — low impact either way.

### D. Login — ALIGNED (fixed this session)
Now matches prototype 1:1: white page, plain green diamond, muted app name, "Login to continue", "with" divider, two-cell Google button (white "G" badge + green→lime gradient label), faint hint, bottom wave. (Earlier draft had an invented white card + wrong button — corrected.)

### E. Feedback (leader give) — ALIGNED (fixed this session)
Right column order (AI Insights on top, eval card below), flat per-objective eval rows with inline `Self: X% · report`, Details button, Manager %/Comment/Save, "✓ Evaluated — locked" note, count badges, +Organization Objective, schedule card — all match `views-reviews.js`.

### F. My Feedback (received) — ALIGNED
Period selector + per-objective cards (Self%/Manager%, Evaluated/Pending, comment or "Awaiting"). Matches `receivedView`.

### G. Analytics — ALIGNED
Percentage/derived model (`objAchieved`/`pctStatus`), current-period status-mix filter, "Avg Achievement", "vs last H". Leader tables/donut retained (prototype keeps them too). Matches.

### H. AI Assistant — ALIGNED
Summary / objective-progress / strengths+focus / report buttons / mock chat, shown immediately for both roles. Only the greeting string changed (Titan→OBS), same as prototype. **Note:** both prototype and MUI still use the *old static* AI mock content (not re-derived from self/manager data) — consistent, so not a divergence.

### I. My Objectives — ⚠️ MAJOR DIVERGENCE (see §2)
Structural + interaction-model mismatch. This is the screen driving the "significantly different" impression.

---

## 2. The one real divergence: My Objectives

| Aspect | Prototype (`views-objectives.js`) | Current MUI | 
|---|---|---|
| Objective rendering | **Rich card per objective** | **Table row** (Objective / Achieved / Status) |
| Self + Manager | **Two columns visible on every card** ("Self evaluation" \| "Manager evaluation") | Hidden; only Achieved% + Status shown in the row |
| Self-assessment edit | **Inline on the card** (number + textarea), autosaves | **Opens a dialog** to edit |
| Manager result | Shown inline ("Awaiting manager evaluation" or %+comment) | Only visible after opening the dialog |
| Card header | Title + period + badge "Evaluated/In progress · {achieved}%" | Status chip + % in separate cells |
| Description | Shown on card | Only in dialog |
| Detail modal | **Read-only**, opened only from Feedback "Details" | Reused for **editing** self-assessment on My Objectives |

Everything else on the screen — period selector (stepper+dropdown+New half-year), read-only past-period banner, Mission Statement card, Org(≤3)/Personal(≤5) sectioning, caps, add-personal — **matches**.

---

## 3. Root cause per difference

| Difference | Cause | Evidence |
|---|---|---|
| My Objectives table vs cards | **Intentional (initial migration), now stale.** Table was built for the OLD weighted model (Weight/Target/Progress/Status cols). This session remapped columns to Achieved/Status rather than restructuring. | `objectives-table.tsx` history; old `Objective` had `weight/target/progress` |
| Self-edit in dialog vs inline | **Consequence of the above** — table rows can't hold editable self/manager columns, so editing was pushed into the existing detail dialog. | `objective-detail-dialog.tsx` `onSaveSelf` |
| Manager column not visible on My Objectives | Same root cause (no card two-column layout). | — |
| Login button/card (earlier draft) | **Accidental / inferred** — invented card chrome + wrong gradient. **Already reverted to match.** | fixed `sign-in-screen.tsx` |
| Feedback right-column order + eval row shape (earlier draft) | **Accidental** — order swapped, extra section headers/badge. **Already fixed.** | fixed `member-objectives.tsx`, `feedback/page.tsx` |
| OBS model itself (org/personal, self/manager, half-year) | **Newer prototype** (`389530f`→`ff9a9e1`) — correctly implemented. | this session's phases 03–08 |

No **unexplained** deviations remain: every current difference traces to either the retained table architecture (My Objectives) or is already reconciled.

---

## 4. Recommendation per difference

| Difference | Verdict | Why |
|---|---|---|
| My Objectives: table → **card + inline two-column self/manager** | **MODIFY to match prototype** | This is the core UX of the OBS model — employees are meant to *self-assess inline* and *see the manager's verdict beside it* on each objective. The table hides both behind a click and loses the description/report. High-value fidelity fix. |
| Self-assessment editing: dialog → **inline card** | **MODIFY (with #1)** | Prototype edits inline and autosaves on input; the dialog adds friction and diverges. |
| Detail dialog | **KEEP, but scope to read-only from Feedback "Details"** | Matches prototype's actual use; already read-only there. Just stop using it as the My Objectives self-edit surface. |
| Login | **KEEP** (already matches) | — |
| Feedback give / My Feedback / Analytics / AI / nav / shell | **KEEP** (already match) | — |
| Theme control cycle-vs-dropdown | **VERIFY, low priority** | Cosmetic; only align if it's a dropdown and you want strict parity. |

Nothing warrants a hard **revert** — the OBS features are correct; only My Objectives' *presentation* needs to move from table to cards.

---

## 5. Recommended migration strategy (when you approve implementation)

Goal: bring My Objectives to prototype fidelity **without** touching the already-aligned screens, and reusing existing primitives.

1. **New component `objective-assessment-card.tsx`** (replaces the table on My Objectives only):
   - Header: title + period + `Badge` ("Evaluated"/"In progress" · `{objAchieved}%`).
   - Description line.
   - Two-column body (MUI `Grid`): **Self** (editable `TextField` number + multiline when `isSelfEditable`, else read-only text + "🔒 Locked after manager evaluation"); **Manager** (%+comment, or `Badge` "Awaiting manager evaluation").
   - Reuse `SectionCard`, `Badge`, `TextField`, `StatusChip`; wire self edits to `setSelfAssessment` (already in `ObjectivesSessionProvider`) — inline, on change/blur.
2. **`objectives/page.tsx`**: render `Org` and `Personal` sections as **stacks of assessment cards** instead of `ObjectivesTable`. Keep the period selector, mission card, banner, caps, add-personal exactly as-is.
3. **Retire `objectives-table.tsx`** (no other consumer) — or keep only if reused elsewhere (it isn't).
4. **`objective-detail-dialog.tsx`**: drop the `onSaveSelf` edit path; keep it **read-only** for the Feedback "Details" button (already how Feedback calls it).
5. **No changes** to Feedback, My Feedback, Analytics, AI, providers, types, selectors, or `objective-status.ts` — the data layer already supports the card layout (fields + `isSelfEditable` exist).
6. Verify: `tsc` + `eslint` + `build`, then screenshot My Objectives (employee + leader) against the prototype card layout.

Estimated blast radius: **2 files changed** (`objectives/page.tsx`, `objective-detail-dialog.tsx`), **1 added** (`objective-assessment-card.tsx`), **1 removed** (`objectives-table.tsx`). Clean, DRY, no architectural churn elsewhere.

---

## Unresolved questions

- **My Objectives layout**: confirm you want the prototype's inline card model (recommended) vs keeping the table as a deliberate MUI improvement. This is the one judgment call — everything else is objectively aligned or already fixed.
- **Theme control**: is cycle-on-click parity required, or is a dropdown acceptable?
- **Evidence feature**: still kept (assumption A1); prototype shows it in the read-only detail modal only. Confirm keep.
