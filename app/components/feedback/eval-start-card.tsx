import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Badge } from "@/app/components/ui/badge";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { SectionCard } from "@/app/components/ui/section-card";
import { Tag } from "@/app/components/ui/tag";
import { avatarColor } from "@/lib/format";
import type { Employee, Objective } from "@/lib/types";
import { EmptyStateText } from "@/lib/theme/components";

/**
 * Evaluated-count badge for a member's current-period objectives — 4-state
 * (no objectives / complete / N of M evaluated / not started). Port of
 * prototype `statusBadgeFor`. Shared by the selected-employee card and the
 * assigned-employees picker dialog (this replaces the old `team-list.tsx`
 * `StatusBadge`, which had a single caller — this page).
 */
export function MemberEvalBadge({ objectives }: { objectives: Objective[] }) {
  const total = objectives.length;
  const evaluated = objectives.filter((o) => o.managerPercent != null).length;
  if (!total) return <Badge tone="gray" label="No objectives" />;
  if (evaluated === total) return <Badge tone="green" label="Complete" />;
  if (evaluated > 0) return <Badge tone="amber" label={`${evaluated}/${total} evaluated`} />;
  return <Badge tone="gray" label="Not started" />;
}

export type EvalStartCardProps = {
  subject: Pick<Employee, "name" | "initials" | "role">;
  /** The subject's current-period objectives. */
  objectives: Objective[];
  onStart: () => void;
};

/**
 * Read-only summary of a member's current-period objectives, shown before
 * the leader reveals the editable `MemberObjectives` evaluation. Port of
 * prototype `evalStartCard`.
 */
export function EvalStartCard({ subject, objectives, onStart }: EvalStartCardProps) {
  const total = objectives.length;
  const evaluated = objectives.filter((o) => o.managerPercent != null).length;
  const allDone = total > 0 && evaluated === total;
  const pct = total ? Math.round((evaluated / total) * 100) : 0;

  return (
    <SectionCard>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              fontSize: 14,
              fontWeight: 700,
              bgcolor: avatarColor(subject.initials || subject.name),
            }}
          >
            {subject.initials}
          </Avatar>
          <Stack spacing={0}>
            <Typography
              variant="caption"
              sx={{ textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, color: "text.secondary" }}
            >
              Evaluation
            </Typography>
            <Typography sx={{ fontWeight: 700, lineHeight: 1.2 }}>{subject.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {subject.role}
            </Typography>
          </Stack>
        </Stack>
        <Badge tone={allDone ? "green" : "amber"} label={`${evaluated}/${total} evaluated`} />
      </Stack>

      {total > 0 && (
        <Box sx={{ mt: 1.75, mb: 0.5 }}>
          <ProgressBar value={pct} tone={allDone ? "green" : "amber"} />
        </Box>
      )}

      {total === 0 ? (
        <EmptyStateText>No objectives for {subject.name} yet.</EmptyStateText>
      ) : (
        <Stack sx={{ mt: 1 }}>
          {objectives.map((o) => {
            const done = o.managerPercent != null;
            return (
              <Stack
                key={o.id}
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  py: 1.5,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  "&:last-of-type": { borderBottom: "none" },
                }}
              >
                <Box
                  sx={{
                    width: 3,
                    alignSelf: "stretch",
                    minHeight: 34,
                    borderRadius: 999,
                    flexShrink: 0,
                    bgcolor: (theme) => theme.palette.status[done ? "green" : "amber"].main,
                  }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Typography sx={{ fontWeight: 600 }}>{o.title}</Typography>
                    <Tag>{o.category === "organization" ? "Org" : "Personal"}</Tag>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                    Self-assessed {o.selfPercent != null ? `${o.selfPercent}%` : "—"}
                  </Typography>
                </Box>
                {done ? (
                  <Badge tone="green" label={`Evaluated · ${o.managerPercent}%`} />
                ) : (
                  <Badge tone="amber" label="Not evaluated" />
                )}
              </Stack>
            );
          })}
        </Stack>
      )}

      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mt: 2, flexWrap: "wrap" }}>
        <Button variant="contained" onClick={onStart}>
          ✎ Start Evaluation
        </Button>
        <Typography variant="body2" color="text.secondary">
          Score each objective&apos;s key results, then finalize.
        </Typography>
      </Stack>
    </SectionCard>
  );
}

export default EvalStartCard;
