# Phase 02 — Login Redesign (Mocked Google SSO)

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md) (decisions 1 & 2)
- Prototype commit `ff9a9e1` (login page)

## Overview
- **Priority:** High (independent)
- **Status:** pending
- **Description:** Replace the multi-field login form panel with a single centered card and one mocked "Sign in with Google" button. Remove email/password mockups, Microsoft button, and the Employee/Leader role ToggleButtonGroup.

## Key Insights
- **Decision 1:** SSO stays MOCKED — no OAuth, no new deps/secrets. Sign-in just sets the `titan-authed` flag and redirects.
- **Decision 2:** Role toggle REMOVED from login. Role now defaults to Employee (via `role-provider.tsx`) and is switched only through the existing topbar `role-toggle.tsx`.
- Target component: `sign-in-screen.tsx` (internal component named `ContentClip`). Keep `handleSignIn` behavior (set flag + redirect), rewrite only the panel markup.

## Requirements
- Functional:
  - Single centered card: logo mark, app name, "Login to continue" heading, one "Sign in with Google" button (white "G" badge + gradient label), hint text: "Prototype — sign-in is simulated; no real Google account is used."
  - No email/password fields, no Microsoft button, no role toggle, no remember-me / forgot-password.
  - On click: set authed flag (`titan-authed`) in localStorage → redirect to `/analytics`.
  - Role no longer set at login; `role-provider` defaults to `"employee"`.
- Non-functional: no new packages; reuse existing MUI + theme; responsive centered layout.

## Architecture
Data flow:
- Input: user click on Google button.
- Transform: `handleSignIn()` writes `localStorage["titan-authed"]="1"` (keep existing key/value convention).
- Exit: `router.push("/analytics")`.
- Role state now sourced from `role-provider` default (`employee`), independent of login.

## Related Code Files (modify)
- `app/components/sign-in-screen.tsx`:
  - Rewrite `ContentClip` panel → single centered card.
  - Remove fake email/password `Box` mockups.
  - Remove Microsoft entry from `socialButtons` array (or collapse array to the single Google button).
  - Remove the role `ToggleButtonGroup` and any role state/handlers local to login.
  - KEEP `handleSignIn` writing `titan-authed` + redirect to `/analytics`.
- `app/providers/role-provider.tsx`:
  - Default role → `"employee"`. Remove any login-time role initialization.
- `app/page.tsx`: unchanged (verify it just renders the sign-in screen / gate).

## Implementation Steps
1. Read current `sign-in-screen.tsx`; identify `ContentClip`, `socialButtons`, role toggle, `handleSignIn`.
2. Replace panel JSX with centered card (reuse `section-card.tsx` or a plain MUI `Card`/`Paper` + theme): logo, app name (OBS), "Login to continue", Google button, hint.
3. Style Google button: white circular "G" badge + gradient text label (match prototype gradient; reuse theme tokens).
4. Delete Microsoft from `socialButtons`; delete role `ToggleButtonGroup` + its state.
5. Ensure `handleSignIn` still sets `titan-authed` and pushes `/analytics`.
6. In `role-provider.tsx`, set default `"employee"`; remove login-driven role write.
7. Typecheck/build.

## Todo List
- [ ] Rewrite `ContentClip` to single centered card
- [ ] Remove email/password mockups
- [ ] Remove Microsoft button from `socialButtons`
- [ ] Remove role ToggleButtonGroup + local role state
- [ ] Add Google button (G badge + gradient label) + hint text
- [ ] Preserve `handleSignIn` (`titan-authed` + `/analytics`)
- [ ] `role-provider` defaults to `employee`
- [ ] Build passes; topbar role-toggle still works post-login

## Success Criteria
- Login shows only the centered card + Google button + hint.
- Clicking signs in and lands on `/analytics` as Employee.
- Topbar role-toggle switches roles after login.
- No new dependency added (`package.json` unchanged).

## Risk Assessment
- **Med / Med:** removing login role-set breaks role default → app renders with undefined role. Mitigation: role-provider default `"employee"` verified before removing login role write.
- **Low / Low:** redirect target mismatch. Mitigation: confirm `/analytics` route exists (it does: `app/(dashboard)/analytics/page.tsx`).
- **Low:** file collision with phase 01 copy edits. Mitigation: do the OBS wordmark copy here.

## Security Considerations
Mocked auth only — no real credentials, no secrets. Same `titan-authed` gating as today; no change to gating strength (prototype-level).

## Next Steps
Independent of data-model phases. Unblocks nothing downstream.
