"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { DashboardCard } from "@/lib/theme/components";

export type AttentionItem = {
  id: number;
  title: string;
  /** Why it needs action, e.g. "Self-assessment not started". */
  reason: string;
};

export type ObjectivesAttentionPanelProps = {
  items: AttentionItem[];
  /** Expand + scroll to the objective card. */
  onJump: (id: number) => void;
};

/**
 * "Needs your attention" callout — surfaces current-period objectives missing a
 * self-assessment or required proof so the next action is visible without
 * scanning every card. Presentation only; the page derives `items`. Renders
 * nothing when there's nothing to act on.
 */
export function ObjectivesAttentionPanel({ items, onJump }: ObjectivesAttentionPanelProps) {
  if (items.length === 0) return null;

  return (
    <DashboardCard
      sx={{
        bgcolor: (theme) => theme.palette.status.amber.soft,
        borderColor: (theme) => theme.palette.status.amber.main,
      }}
    >
      <Stack spacing={1.25}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <WarningAmberIcon
            fontSize="small"
            sx={{ color: (theme) => theme.palette.status.amber.main }}
          />
          <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
            Needs your attention ({items.length})
          </Typography>
        </Stack>
        <Stack spacing={0.5}>
          {items.map((item) => (
            <Button
              key={item.id}
              onClick={() => onJump(item.id)}
              endIcon={<ChevronRightIcon />}
              sx={{
                width: "100%",
                justifyContent: "space-between",
                textTransform: "none",
                color: "text.primary",
                px: 1.25,
                py: 0.75,
                textAlign: "left",
              }}
            >
              <Typography component="span" variant="body2">
                <Box component="strong" sx={{ fontWeight: 700 }}>
                  {item.title}
                </Box>{" "}
                — {item.reason}
              </Typography>
            </Button>
          ))}
        </Stack>
      </Stack>
    </DashboardCard>
  );
}

export default ObjectivesAttentionPanel;
