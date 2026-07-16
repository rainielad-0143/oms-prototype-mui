import { Box, Card, Typography } from "@mui/material";
import { SectionHeading } from "@/lib/theme/components";
import type { ObjectiveStatus } from "@/lib/types";
import StatusChip from "@/app/components/ui/status-chip";
import ProgressBar, {
  type ProgressBarTone,
} from "@/app/components/ui/progress-bar";

type ScoreCardProps = {
  title: string;
  subtitle: string;
  score: number;
  status: ObjectiveStatus;
  count: number;
};

// Prototype `UI.progress` tone mapping: at-risk→amber, everything else→green.
const PROGRESS_TONE: Record<ObjectiveStatus, ProgressBarTone> = {
  "on-track": "green",
  "at-risk": "amber",
  completed: "green",
  draft: "neutral",
};

/**
 * Final Overall Score — single figure computed from per-objective achievement
 * (simple average). Mirrors prototype `overallScoreCard`.
 */
export default function ScoreCard({
  title,
  subtitle,
  score,
  status,
  count,
}: ScoreCardProps) {
  return (
    <Card elevation={1} sx={{ p: 2, borderRadius: 1 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left */}
        <Box>
          <Box sx={{ display: "flex", gap: 2, alignItems: "baseline" }}>
            <SectionHeading>{title}</SectionHeading>
            <Typography variant="body2" color="text.secondary">
              computed from {count} objective{count === 1 ? "" : "s"}
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        {/* Right */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 0.5,
          }}
        >
          <Typography sx={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1 }}>
            {score}%
          </Typography>
          <StatusChip status={status} />
        </Box>
      </Box>

      <Box sx={{ mt: 1.5 }}>
        <ProgressBar value={score} tone={PROGRESS_TONE[status]} />
      </Box>
    </Card>
  );
}
