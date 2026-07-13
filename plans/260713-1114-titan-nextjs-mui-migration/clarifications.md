# Clarifications — Titan Migration

## Session 2026-07-13
- Q: How faithfully replicate the 4-palette theme switcher? → A: All 4 palettes (Evergreen/Indigo/Graphite/Midnight-dark) as MUI theme variants + topbar switcher, persisted to localStorage `titan-theme`.
- Q: How map the 5 views to routes? → A: Real Next.js App Router routes per view (/analytics, /objectives, /ai, /my-feedback, /feedback) under one shared authenticated (dashboard) layout; /analytics is home after login; /feedback is leader-only.
- Q: How handle auth and roles? → A: Keep fake auth (localStorage titan-authed + titan-role); reuse existing sign-in screen; in-app Employee/Leader toggle in topbar, persisted.
- Q: Charts — Recharts or port pure CSS/SVG? → A: Port pure SVG/CSS (no heavy dep) to match prototype exactly (Carlo decision, YAGNI/KISS).
- Q: Nav icons — literal unicode glyphs or MUI icons? → A: MUI icons approximating glyphs for production feel; noted as deviation.
