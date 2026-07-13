import type { Theme } from "@mui/material/styles";
import { statusMix } from "@/lib/data/selectors";
import type { Objective } from "@/lib/types";
import type { InsightBarSegment } from "@/app/components/ui/charts/insight-bar";

/**
 * Objective status mix -> `InsightBar` segments. Port of prototype
 * `statusMix(objectives)`. Colors are mapped 1:1 to theme tokens
 * (`--green-deep`, `--donut-amber`, `--lime`, `--lime-2`).
 */
export function objectiveStatusSegments(objectives: Objective[], theme: Theme): InsightBarSegment[] {
  const mix = statusMix(objectives);
  return [
    { label: "On track", value: mix["on-track"], color: theme.palette.brand.forest },
    { label: "At risk", value: mix["at-risk"], color: theme.palette.brand.donutAmber },
    { label: "Completed", value: mix.completed, color: theme.palette.brand.lime },
    { label: "Draft", value: mix.draft, color: theme.palette.brand.lime2 },
  ];
}
