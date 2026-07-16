import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { Badge, type BadgeTone } from "@/app/components/ui/badge";
import { ProgressBar, type ProgressBarTone } from "@/app/components/ui/progress-bar";
import { KPIS } from "@/lib/data";
import type { Kpi, KpiScope } from "@/lib/types";
import { SectionHeading } from "@/lib/theme/components";

type KpiStat = {
  attain: number;
  bar: number;
  tone: BadgeTone;
  label: string;
  barTone: ProgressBarTone;
};

/**
 * KPI attainment vs target. Port of prototype `UI.kpiStat`.
 * Threshold: exceeded (≥100%) · on track (≥80%) · at risk (<80%).
 */
export function kpiStat(kpi: Kpi): KpiStat {
  let attain: number;
  if (kpi.direction === "lower") attain = kpi.value <= 0 ? 150 : (kpi.target / kpi.value) * 100;
  else attain = kpi.target <= 0 ? 0 : (kpi.value / kpi.target) * 100;
  attain = Math.round(attain);
  let tone: BadgeTone;
  let label: string;
  if (attain >= 100) {
    tone = "green";
    label = "Exceeded";
  } else if (attain >= 80) {
    tone = "blue";
    label = "On Track";
  } else {
    tone = "amber";
    label = "At Risk";
  }
  return {
    attain,
    bar: Math.max(0, Math.min(100, attain)),
    tone,
    label,
    barTone: attain < 80 ? "amber" : "green",
  };
}

/** Single KPI card — definition · measurement · threshold. Port of prototype `kpiCard`. */
function KpiCard({ kpi }: { kpi: Kpi }) {
  const stat = kpiStat(kpi);
  const targetLabel =
    kpi.direction === "lower"
      ? `Target ≤ ${kpi.target}${kpi.unit}`
      : `Target ${kpi.target}${kpi.unit}`;
  return (
    <SectionCard>
      <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body1" component="strong" sx={{ fontWeight: 700 }}>
            {kpi.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
            {kpi.definition}
          </Typography>
        </Box>
        <Badge tone={stat.tone} label={stat.label} />
      </Stack>
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "flex-end", mt: 1.5, mb: 1 }}>
        <Typography
          component="div"
          sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}
        >
          {kpi.value}
          {kpi.unit}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
          {targetLabel} · {stat.attain}% attainment
        </Typography>
      </Stack>
      <ProgressBar value={stat.bar} tone={stat.barTone} />
    </SectionCard>
  );
}

/**
 * KPI tracking section for the Analytics page. Port of prototype `kpiSection`.
 * Renders a "KPIs" heading + a two-column grid of KPI cards filtered by scope.
 */
export function KpiSection({ scope }: { scope: KpiScope }) {
  const kpis = KPIS.filter((k) => k.scope === scope);
  if (!kpis.length) return null;
  return (
    <Stack spacing={1.5}>
      <Box>
        <SectionHeading>KPIs</SectionHeading>
        <Typography variant="body2" color="text.secondary">
          Definition · measurement · threshold tracking
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {kpis.map((kpi) => (
          <Grid key={kpi.id} size={{ xs: 12, md: 6 }}>
            <KpiCard kpi={kpi} />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}

export default KpiSection;
