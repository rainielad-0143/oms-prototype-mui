"use client";

import { Box, Stack, Typography } from "@mui/material";

export type DonutSegment = {
  label: string;
  value: number;
  color: string;
};

export type DonutProps = {
  segments: DonutSegment[];
  centerLabel: string;
  centerValue: string | number;
};

/** Pure-CSS conic-gradient donut. Port of prototype `UI.donut`. */
export function Donut({ segments, centerLabel, centerValue }: DonutProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const { stops } = segments.reduce<{ stops: string[]; acc: number }>(
    (state, s) => {
      const start = (state.acc / total) * 100;
      const acc = state.acc + s.value;
      const end = (acc / total) * 100;
      return { stops: [...state.stops, `${s.color} ${start.toFixed(1)}% ${end.toFixed(1)}%`], acc };
    },
    { stops: [], acc: 0 },
  );
  const stopsCss = stops.join(", ");

  return (
    <Stack spacing={2} sx={{ alignItems: "center", pt: 0.75 }}>
      <Box sx={{ position: "relative", width: 168, height: 168 }}>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            background: `conic-gradient(${stopsCss})`,
          }}
        />
        <Stack
          sx={{
            alignItems: "center",
            justifyContent: "center",
            position: "absolute",
            inset: "22%",
            bgcolor: "background.paper",
            borderRadius: "50%",
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
            {centerLabel}
          </Typography>
          <Typography sx={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>
            {centerValue}
          </Typography>
        </Stack>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: 2,
          rowGap: 1,
          width: "100%",
        }}
      >
        {segments.map((s) => (
          <Stack key={s.label} direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", color: "text.secondary" }}>
              <Box sx={{ width: 10, height: 10, borderRadius: "3px", bgcolor: s.color, flexShrink: 0 }} />
              <Typography variant="body2">{s.label}</Typography>
            </Stack>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {s.value}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
}

export default Donut;
