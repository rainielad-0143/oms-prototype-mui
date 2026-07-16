import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material";
import InsightsIcon from "@mui/icons-material/Insights";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import RateReviewIcon from "@mui/icons-material/RateReview";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

// Typed port of the `.nav-item` list in prototype/admin-oms/index.html + the
// leader-only gating rule from prototype/admin-oms/app.js `render()`.
// "My Feedback" folded into My Objectives; "Evidence Review" moved onto each
// objective — both removed as standalone nav items. Delta v2 patch: `app.js`
// now gates `reports` alongside `feedback`/`admin` (leader-only), moved after
// Feedback in the nav order.
export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<SvgIconProps>;
  leaderOnly?: boolean;
  /** Render a divider above this item (before the leader-only group). */
  dividerBefore?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Analytics", href: "/analytics", icon: InsightsIcon },
  { label: "My Objectives", href: "/objectives", icon: TrackChangesIcon },
  { label: "AI Assistant", href: "/ai", icon: AutoAwesomeIcon },
  { label: "Peer Review", href: "/peer-review", icon: StarBorderIcon },
  { label: "Feedback", href: "/feedback", icon: RateReviewIcon, leaderOnly: true, dividerBefore: true },
  { label: "Reports", href: "/reports", icon: AssessmentIcon, leaderOnly: true },
  { label: "Admin", href: "/admin", icon: SettingsIcon, leaderOnly: true },
];

/** Route -> page title, replaces prototype `VIEW_TITLES`. */
export const PAGE_TITLES: Record<string, string> = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.href, item.label]),
);
