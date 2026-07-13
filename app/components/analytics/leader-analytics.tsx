"use client";

import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { StatTile } from "@/app/components/ui/stat-tile";
import { SectionCard } from "@/app/components/ui/section-card";
import { PersonCell } from "@/app/components/ui/person-cell";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { StatusChip } from "@/app/components/ui/status-chip";
import { Badge } from "@/app/components/ui/badge";
import { InsightBar } from "@/app/components/ui/charts/insight-bar";
import { Donut } from "@/app/components/ui/charts/donut";
import { BarChart } from "@/app/components/ui/charts/bar-chart";
import { statusToTone } from "@/app/components/analytics/objective-progress-rows";
import { objectiveStatusSegments } from "@/app/components/analytics/status-mix-segments";
import { bandColor } from "@/app/components/analytics/band-colors";
import { PersonRowList } from "@/app/components/analytics/person-row-list";
import { getTeam, topPerformers, lowPerformers, objectivesForPeriod } from "@/lib/data/selectors";
import { DEPARTMENTS, DISTRIBUTION, PEER_REVIEWS } from "@/lib/data";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";

const ENGINEERING = "Engineering";

/** Small score badge — port of prototype `.badge.green` / `.badge.red`. */
function ScoreBadge({ score, tone }: { score: number; tone: "green" | "red" }) {
  return <Badge tone={tone} label={score} />;
}

/**
 * Leader — team + org analytics. Port of prototype `leaderAnalytics()`.
 * Headline stats (Team Avg 80, Objective Completion 78%, etc.) are hardcoded
 * mock values, kept verbatim from the prototype.
 */
export function LeaderAnalytics() {
  const theme = useTheme();
  const { objectives, period } = useObjectivesSession();
  const team = getTeam(ENGINEERING);
  const attention = team.filter((e) => e.status === "at-risk" || e.trend === "down");
  const statusSegments = objectiveStatusSegments(objectivesForPeriod(objectives, period), theme);
  const distribution = DISTRIBUTION.map((d) => ({
    label: d.band,
    value: d.count,
    color: bandColor(d.band, theme),
  }));
  const distTotal = DISTRIBUTION.reduce((sum, d) => sum + d.count, 0);
  const top = topPerformers(4);
  const low = lowPerformers(71);

  return (
    <Stack spacing={2}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Team Avg Score" value="80" delta="+2" up />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Objective Completion" value="78%" delta="+6%" up />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile
            label="Pending Feedback"
            value={String(PEER_REVIEWS.filter((r) => r.status === "pending").length)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatTile label="Need Attention" value={String(attention.length)} delta="-1" up />
        </Grid>
      </Grid>

      <SectionCard title="Objective Status Mix" hint="All objectives">
        <InsightBar segments={statusSegments} />
      </SectionCard>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Team Performance">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Member</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Progress</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {team.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>
                      <PersonCell name={e.name} sub={e.role} />
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontWeight: 700 }}>{e.score}</Typography>
                    </TableCell>
                    <TableCell sx={{ minWidth: 120 }}>
                      <ProgressBar value={e.score} tone={statusToTone(e.status)} />
                    </TableCell>
                    <TableCell>
                      <StatusChip status={e.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Performance Distribution">
            <Donut segments={distribution} centerLabel="Total" centerValue={distTotal} />
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Department Performance">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Department</TableCell>
                  <TableCell>People</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Completion</TableCell>
                  <TableCell align="right" />
                </TableRow>
              </TableHead>
              <TableBody>
                {DEPARTMENTS.map((d) => (
                  <TableRow key={d.name}>
                    <TableCell>
                      <Typography sx={{ fontWeight: 700 }}>{d.name}</Typography>
                    </TableCell>
                    <TableCell>{d.headcount}</TableCell>
                    <TableCell>{d.score}</TableCell>
                    <TableCell sx={{ minWidth: 140 }}>
                      <ProgressBar value={d.completion} tone={d.completion < 76 ? "amber" : "green"} />
                    </TableCell>
                    <TableCell align="right">{d.completion}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Department Score Comparison">
            <BarChart data={DEPARTMENTS.map((d) => ({ label: d.name.slice(0, 4), value: d.score }))} />
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Top Performers">
            <PersonRowList
              items={top.map((e) => ({
                id: e.id,
                name: e.name,
                sub: e.dept,
                right: <ScoreBadge score={e.score} tone="green" />,
              }))}
            />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="Low Performance Alerts">
            <PersonRowList
              items={low.map((e) => ({
                id: e.id,
                name: e.name,
                sub: e.dept,
                right: <ScoreBadge score={e.score} tone="red" />,
              }))}
              emptyMessage="No low-performance alerts"
            />
          </SectionCard>
        </Grid>
      </Grid>

      <SectionCard title="Employees Needing Attention">
        <PersonRowList
          items={attention.map((e) => ({
            id: e.id,
            name: e.name,
            sub: e.role,
            right: <StatusChip status={e.status} />,
          }))}
          emptyMessage="No one needs attention 🎉"
        />
      </SectionCard>
    </Stack>
  );
}

export default LeaderAnalytics;
