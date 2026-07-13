import { Box, Stack, Typography } from "@mui/material";

export type InsightBarSegment = {
  label: string;
  value: number;
  color: string;
};

export type InsightBarProps = {
  segments: InsightBarSegment[];
};

/** Thin segmented proportional bar. Port of prototype `UI.insightBar`. Server-safe. */
export function InsightBar({ segments }: InsightBarProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  return (
    <Box>
      <Stack direction="row" sx={{ height: 8, borderRadius: 999, overflow: "hidden", my: 0.75 }}>
        {segments.map((s) => (
          <Box
            key={s.label}
            sx={{
              width: `${((s.value / total) * 100).toFixed(1)}%`,
              bgcolor: s.color,
              height: "100%",
            }}
          />
        ))}
      </Stack>
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1.75 }}>
        {segments.map((s) => (
          <Stack key={s.label} direction="row" spacing={0.875} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 10, height: 10, borderRadius: "3px", bgcolor: s.color, flexShrink: 0 }} />
            <Typography variant="body2" color="text.secondary">
              {s.label} {s.value}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}

export default InsightBar;
