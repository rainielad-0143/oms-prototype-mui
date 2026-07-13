import { LinearProgress } from "@mui/material";

export type ProgressBarTone = "green" | "amber" | "red" | "neutral";

export type ProgressBarProps = {
  value: number;
  tone?: ProgressBarTone;
};

const TONE_COLOR: Record<ProgressBarTone, "success" | "warning" | "error" | "primary"> = {
  green: "success",
  amber: "warning",
  red: "error",
  neutral: "primary",
};

/** Replaces prototype `UI.progress` / `.progress`. Server-safe (no hooks). */
export function ProgressBar({ value, tone = "green" }: ProgressBarProps) {
  return (
    <LinearProgress
      variant="determinate"
      value={Math.max(0, Math.min(100, value))}
      color={TONE_COLOR[tone]}
      sx={{
        height: 7,
        borderRadius: 999,
        bgcolor: (theme) => theme.palette.brand.track,
        "& .MuiLinearProgress-bar": {
          borderRadius: 999,
        },
      }}
    />
  );
}

export default ProgressBar;
