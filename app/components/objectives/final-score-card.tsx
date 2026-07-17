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
    <Card
      elevation={1}
      sx={{ p: 2, borderRadius: 1, height: "100%", display: "flex", flexDirection: "column" }}
    >
      {/* Header */}
      <SectionHeading>{title}</SectionHeading>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
        {subtitle}
      </Typography>

      {/* Score block — pushed to the bottom so it aligns across the row */}
      <Box sx={{ mt: "auto", pt: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
          <Typography sx={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}>
            {score}%
          </Typography>
          <StatusChip status={status} />
        </Box>
        <ProgressBar value={score} tone={PROGRESS_TONE[status]} />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
          computed from {count} objective{count === 1 ? "" : "s"}
        </Typography>
      </Box>
    </Card>
  );
}
