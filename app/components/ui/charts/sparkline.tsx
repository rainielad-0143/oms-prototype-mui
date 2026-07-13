"use client";

import { useTheme } from "@mui/material/styles";

export type SparklineProps = {
  values: number[];
  labels?: string[];
};

const WIDTH = 520;
const HEIGHT = 90;
const PAD = 6;

/** Inline SVG line chart. Port of prototype `UI.sparkline`. */
export function Sparkline({ values, labels }: SparklineProps) {
  const theme = useTheme();

  if (values.length === 0) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = (WIDTH - PAD * 2) / Math.max(values.length - 1, 1);

  const points = values.map((v, i) => {
    const x = PAD + i * step;
    const y = HEIGHT - PAD - ((v - min) / span) * (HEIGHT - PAD * 2);
    return [x, y] as const;
  });

  const line = points.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area =
    `M${points[0][0]},${HEIGHT - PAD} ` +
    points.map((p) => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") +
    ` L${points[points.length - 1][0]},${HEIGHT - PAD} Z`;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT + 12}`}
      preserveAspectRatio="none"
      style={{ width: "100%", height: 90, display: "block" }}
    >
      <path d={area} fill={theme.palette.brand.accentSoft} />
      <path
        d={line}
        fill="none"
        stroke={theme.palette.primary.main}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => (
        <circle key={i} cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r={3} fill={theme.palette.primary.main} />
      ))}
      {labels?.map((label, i) => (
        <text
          key={label + i}
          x={(PAD + i * step).toFixed(1)}
          y={HEIGHT}
          fontSize={9}
          fill={theme.palette.text.secondary}
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </svg>
  );
}

export default Sparkline;
