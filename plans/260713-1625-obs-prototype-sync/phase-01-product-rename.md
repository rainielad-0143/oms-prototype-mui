# Phase 01 — Product Rename → OBS

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md)
- Prototype commit `ff9a9e1` (rename portion)

## Overview
- **Priority:** High (quick win, independent)
- **Status:** pending
- **Description:** Cosmetic copy change. "Titan" → "Sun PH Objective Monitoring System (OBS)" in user-visible strings only. Internal codenames (localStorage keys `titan-authed`/`titan-role`, code comments) left unchanged.

## Key Insights
- Scope is copy/branding ONLY. No logic, no key renames, no file renames.
- Grep first to find every user-visible "Titan" string; do not blind-replace (would hit localStorage keys/comments).

## Requirements
- Functional: browser tab title shows "OBS"; sidebar brand text, sign-in wordmark, and AI chat greeting reflect the new name.
- Non-functional: zero behavior change; `titan-*` localStorage keys and comments untouched.

## Architecture
Data flow: static string constants rendered in `metadata`, `<Typography>`, and chat greeting builders. No state involved.

## Related Code Files (modify)
- `app/layout.tsx` — `metadata.title` → "OBS" (page title).
- `app/components/layout/sidebar.tsx` — brand `<Typography>` → "Sun PH Objective Monitoring System (OBS)" (use full name or "OBS" per prototype sidebar; match prototype exact string).
- `app/components/sign-in-screen.tsx` — wordmark + headline strings (note: also fully rewritten in phase 02; coordinate — do the copy there if phase 02 lands first).
- `app/components/ai/ai-chat.tsx` — greeting string(s) referencing "Titan".

## Implementation Steps
1. `grep -rin "titan" app lib` — classify each hit as user-visible copy vs. codename/key/comment.
2. Confirm exact target strings against prototype `ff9a9e1` (page `<title>`, sidebar brand, login wordmark, chat greeting).
3. Replace ONLY user-visible copy hits. Leave `"titan-authed"`, `"titan-role"`, comments intact.
4. If phase 02 already rewrote sign-in-screen, skip its copy here (avoid conflict).

## Todo List
- [ ] Grep + classify all "titan" occurrences
- [ ] Update `app/layout.tsx` metadata.title
- [ ] Update sidebar brand text
- [ ] Update AI chat greeting
- [ ] Update sign-in wordmark (or defer to phase 02)
- [ ] Build passes, keys/comments unchanged

## Success Criteria
- Tab title reads "OBS"; sidebar + login + chat show new name.
- `grep "titan-authed\|titan-role"` still returns the original keys.
- `next build` / typecheck green.

## Risk Assessment
- **Low / Low:** accidental rename of localStorage keys → auth breaks. Mitigation: classify before replace; never `sed` globally.
- **Low:** file-collision with phase 02 on `sign-in-screen.tsx`. Mitigation: sequence — do login copy inside phase 02 if it runs.

## Security Considerations
None. No auth logic touched.

## Next Steps
Independent. Can run first or parallel with phase 02.
