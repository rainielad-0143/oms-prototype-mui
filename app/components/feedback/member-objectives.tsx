import { Box, Stack, Typography } from "@mui/material";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { SectionCard } from "@/app/components/ui/section-card";
import { StatusChip } from "@/app/components/ui/status-chip";
import { statusToTone } from "@/app/components/analytics/objective-progress-rows";
import type { Objective } from "@/lib/types";

export type MemberObjectivesProps = {
  subjectName: string;
  objectives: Objective[];
  onSelectObjective: (id: number) => void;
};

/**
 * Selected team member's objectives — context for giving feedback. Rows are
 * clickable and open the shared `ObjectiveDetailDialog` (lifted to the page).
 * Visually matches `ObjectiveProgressRows`, but that shared component has no
 * per-row click hook, so rows are rendered locally here rather than modifying
 * a component shared by other roles/views. Port of prototype `memberObjectives`.
 */
export function MemberObjectives({ subjectName, objectives, onSelectObjective }: MemberObjectivesProps) {
  const title = `${subjectName}'s Objectives`;
  const hint = `${objectives.length} total`;

  if (objectives.length === 0) {
    return (
      <SectionCard title={title} hint={hint}>
        <Typography sx={{ color: "text.secondary", textAlign: "center", py: 3 }}>
          No objectives assigned to {subjectName} yet.
        </Typography>
      </SectionCard>
    );
  }

  return (
    <SectionCard title={title} hint={hint}>
      <Stack>
        {objectives.map((o, i) => (
          <Stack
            key={o.id}
            direction="row"
            spacing={2}
            onClick={() => onSelectObjective(o.id)}
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              py: 1.375,
              px: 1,
              mx: -1,
              borderRadius: 1,
              cursor: "pointer",
              borderBottom: i < objectives.length - 1 ? "1px solid" : "none",
              borderColor: "divider",
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 700 }}>{o.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {o.period} · weight {o.weight}%
              </Typography>
            </Box>
            <Box sx={{ width: 160, flexShrink: 0 }}>
              <ProgressBar value={o.progress} tone={statusToTone(o.status)} />
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", justifyContent: "space-between", mt: 0.625 }}
              >
                <Typography variant="caption" color="text.secondary">
                  {o.progress}%
                </Typography>
                <StatusChip status={o.status} />
              </Stack>
            </Box>
          </Stack>
        ))}
      </Stack>
    </SectionCard>
  );
}

export default MemberObjectives;
