"use client";

import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import { StatTile } from "@/app/components/ui/stat-tile";
import { SectionCard } from "@/app/components/ui/section-card";
import { Sparkline } from "@/app/components/ui/charts/sparkline";
import { InsightBar } from "@/app/components/ui/charts/insight-bar";
import { ObjectiveProgressRows } from "@/app/components/analytics/objective-progress-rows";
import { objectiveStatusSegments } from "@/app/components/analytics/status-mix-segments";
import { getObjectivesByOwner } from "@/lib/data/selectors";
import { TREND_6M } from "@/lib/data";
import { useCurrentUser } from "@/lib/hooks/use-current-user";

/**
 * Employee — personal analytics. Port of prototype `employeeAnalytics()`.
 * Headline stats (Overall Score 88, Peer Rating 4.4) are hardcoded mock
 * values, kept verbatim from the prototype.
 */
export function EmployeeAnalytics() {
  const theme = useTheme();
  const currentUser = useCurrentUser();
  const mine = getObjectivesByOwner(currentUser.name);
  const activeCount = mine.filter((o) => o.status !== "completed").length;
  const avgProgress = mine.length
    ? Math.round(mine.reduce((sum, o) => sum + o.progress, 0) / mine.length)
    : 0;
  const segments = objectiveStatusSegments(mine, theme);
  const trendValues = TREND_6M.map((t) => t.value);
  const trendLabels = TREND_6M.map((t) => t.label);

  return (
    <Stack spacing={2}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Overall Score" value="88" delta="+4 vs last Q" up />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Active Objectives" value={String(activeCount)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Avg Progress" value={`${avgProgress}%`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Peer Rating" value="4.4" delta="+0.3" up />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Performance Trend" hint="Last 6 months">
            <Sparkline values={trendValues} labels={trendLabels} />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Objective Status Mix">
            <InsightBar segments={segments} />
          </SectionCard>
        </Grid>
      </Grid>

      <SectionCard title="Objective Progress" hint={`${mine.length} objectives · Q3 2026`}>
        <ObjectiveProgressRows objectives={mine} />
      </SectionCard>
    </Stack>
  );
}

export default EmployeeAnalytics;
