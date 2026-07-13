"use client";

import { Box, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export type BarChartDatum = {
  label: string;
  value: number;
};

export type BarChartProps = {
  data: BarChartDatum[];
  unit?: string;
  /** "solid" (deep brand green, default) or "soft" (lime) fill. */
  variant?: "solid" | "soft";
};

/** Simple pure-CSS bar chart. Port of prototype `UI.barChart` / `.bars`. */
export function BarChart({ data, unit = "", variant = "solid" }: BarChartProps) {
  const theme = useTheme();
  const max = Math.max(...data.map((d) => d.value), 1);
  const barColor = variant === "soft" ? theme.palette.brand.lime : theme.palette.brand.forest;

  return (
    <Stack direction="row" spacing={1.75} sx={{ alignItems: "flex-end", height: 150, pt: 1.25 }}>
      {data.map((d) => (
        <Stack
          key={d.label}
          spacing={1}
          sx={{ flex: 1, alignItems: "center", justifyContent: "flex-end", height: "100%" }}
        >
          <Typography variant="caption" sx={{ color: "text.disabled", textTransform: "none", letterSpacing: 0, fontWeight: 600 }}>
            {d.value}
            {unit}
          </Typography>
          <Box
            sx={{
              width: "60%",
              maxWidth: 42,
              minHeight: 4,
              borderRadius: "6px 6px 0 0",
              bgcolor: barColor,
              height: `${Math.round((d.value / max) * 100)}%`,
              transition: "height .3s",
            }}
          />
          <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "none", letterSpacing: 0, fontWeight: 600 }}>
            {d.label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

export default BarChart;
