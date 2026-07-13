import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material";
import InsightsIcon from "@mui/icons-material/Insights";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import RateReviewIcon from "@mui/icons-material/RateReview";

// Typed port of the `.nav-item` list in prototype/index.html + the
// leader-only gating rule for "Feedback" from prototype/app.js `render()`.
export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<SvgIconProps>;
  leaderOnly?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Analytics", href: "/analytics", icon: InsightsIcon },
  { label: "My Objectives", href: "/objectives", icon: TrackChangesIcon },
  { label: "AI Assistant", href: "/ai", icon: AutoAwesomeIcon },
  { label: "My Feedback", href: "/my-feedback", icon: ThumbUpAltIcon },
  { label: "Feedback", href: "/feedback", icon: RateReviewIcon, leaderOnly: true },
];

/** Route -> page title, replaces prototype `VIEW_TITLES`. */
export const PAGE_TITLES: Record<string, string> = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.href, item.label]),
);
