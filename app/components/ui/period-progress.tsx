"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import type { SvgIconComponent } from "@mui/icons-material";
import type { Theme } from "@mui/material/styles";
import { DashboardCard } from "@/lib/theme/components";

export type ProgressGroupTone = "done" | "action" | "waiting" | "muted";

export type ProgressGroup = {
  /** Drives the row's icon + accent colour. */
  tone: ProgressGroupTone;
  /** Short bucket name, e.g. "Your turn". */
  title: string;
  /** Plain-language summary of what's in this bucket. */
  detail: string;
  /** Optional jump to the relevant objectives (renders the row as a link). */
  onClick?: () => void;
};

export type PeriodProgressProps = {
  groups: ProgressGroup[];
};

const TONE_META: Record<
  ProgressGroupTone,
  { Icon: SvgIconComponent; color: (t: Theme) => string }
> = {
  done: { Icon: CheckCircleRoundedIcon, color: (t) => t.palette.status.green.main },
  action: { Icon: PendingActionsRoundedIcon, color: (t) => t.palette.status.amber.main },
  waiting: { Icon: HourglassTopRoundedIcon, color: (t) => t.palette.status.blue.main },
  muted: { Icon: RadioButtonUncheckedRoundedIcon, color: (t) => t.palette.text.disabled },
};

function GroupRow({ group }: { group: ProgressGroup }) {
  const { Icon, color } = TONE_META[group.tone];
  const interactive = Boolean(group.onClick);

  const content = (
    <Stack
      direction="row"
      spacing={1.25}
      sx={{ alignItems: "center", width: "100%", textAlign: "left" }}
    >
      <Icon sx={{ fontSize: 20, color, flexShrink: 0 }} />
      <Typography variant="interSemiBold" sx={{ fontSize: 14, flexShrink: 0, minWidth: 72 }}>
        {group.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ flex: 1, minWidth: 0 }}>
        {group.detail}
      </Typography>
      {interactive && (
        <ChevronRightRoundedIcon sx={{ fontSize: 20, color: "text.disabled", flexShrink: 0 }} />
      )}
    </Stack>
  );

  if (!interactive) {
    return <Box sx={{ py: 0.5 }}>{content}</Box>;
  }

  return (
    <ButtonBase
      onClick={group.onClick}
      sx={{
        display: "block",
        width: "100%",
        borderRadius: 1,
        px: 1,
        mx: -1,
        py: 0.5,
        transition: (t) => t.transitions.create("background-color"),
        "&:hover": { bgcolor: "action.hover" },
      }}
    >
      {content}
    </ButtonBase>
  );
}

/**
 * "Your half-year at a glance" — a plain-language status summary that groups the
 * lifecycle by what it MEANS to the owner rather than by internal stage:
 * what's Done, what's their turn (needs action from them), and what they're
 * Waiting on (leader/manager). Deliberately not a stepper/wizard — the buckets
 * describe ownership, not a sequence. Presentation only; the page derives the
 * `groups` (labels, summaries, jump handlers) from objective status.
 */
export function PeriodProgress({ groups }: PeriodProgressProps) {
  return (
    <DashboardCard sx={{ height: "100%" }}>
      <Stack spacing={1.5}>
        <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
          Your half-year at a glance
        </Typography>
        <Stack spacing={0.5}>
          {groups.map((group) => (
            <GroupRow key={group.title} group={group} />
          ))}
        </Stack>
      </Stack>
    </DashboardCard>
  );
}

export default PeriodProgress;
