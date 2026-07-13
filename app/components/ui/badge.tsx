import { Chip } from "@mui/material";
import type { ReactNode } from "react";

/**
 * Shared badge — 1:1 port of the prototype `.badge` (soft bg + solid text +
 * leading `currentColor` dot). Colors are theme-invariant, pulled from the
 * theme `status` pairs; `gray` uses the neutral track/muted pair.
 * Single source for StatusChip and every other badge-style chip.
 */
export type BadgeTone = "green" | "amber" | "red" | "blue" | "gray";

export type BadgeProps = {
  tone: BadgeTone;
  label: ReactNode;
};

export function Badge({ tone, label }: BadgeProps) {
  return (
    <Chip
      size="small"
      label={label}
      variant="filled"
      sx={{
        fontWeight: 600,
        fontSize: 12,
        bgcolor: (theme) =>
          tone === "gray" ? theme.palette.brand.track : theme.palette.status[tone].soft,
        color: (theme) =>
          tone === "gray" ? theme.palette.text.secondary : theme.palette.status[tone].main,
        // Prototype `.badge::before` — leading dot in the badge's own text color.
        "& .MuiChip-label": {
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
        },
        "& .MuiChip-label::before": {
          content: '""',
          width: 6,
          height: 6,
          borderRadius: "50%",
          bgcolor: "currentColor",
          opacity: 0.8,
          flexShrink: 0,
        },
      }}
    />
  );
}

export default Badge;
