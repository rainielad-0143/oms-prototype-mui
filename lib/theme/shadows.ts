// Design-system shadow tokens.
//
// The soft two-layer card elevation from the prototype (`--shadow-card`).
// Theme-invariant (identical across all 4 palettes, matching the prototype),
// so it lives here as a single source of truth instead of being hardcoded at
// each surface. Consumed by the `DashboardCard` styled surface and any other
// elevated surface (hero banner, sign-in card) that needs the same elevation.
export const CARD_SHADOW = "0 1px 2px rgba(20,22,40,.04), 0 4px 16px rgba(20,22,40,.05)";
