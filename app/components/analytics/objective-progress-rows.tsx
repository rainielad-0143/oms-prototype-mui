import { Box, Stack, Typography } from "@mui/material";
import { ProgressBar, type ProgressBarTone } from "@/app/components/ui/progress-bar";
import { StatusChip } from "@/app/components/ui/status-chip";
import { objAchieved, pctStatus } from "@/lib/data/objective-status";
import type { Objective, ObjectiveStatus } from "@/lib/types";

export type ObjectiveProgressRowsProps = {
  objectives: Objective[];
};

/**
 * Maps an objective status to a `ProgressBar` tone. Port of prototype
 * `UI.progress(pct, status)`: only "at-risk" diverges (amber); every other
 * status renders the default green bar.
 */
export function statusToTone(status: ObjectiveStatus): ProgressBarTone {
  return status === "at-risk" ? "amber" : "green";
}

/**
 * Compact objective rows — title + weight/due, `ProgressBar` + %/`StatusChip`.
 * Port of prototype `objectiveProgressRows()`. Server-safe (no hooks); shared
 * by employee analytics, leader analytics, and feedback views.
 */
export function ObjectiveProgressRows({ objectives }: ObjectiveProgressRowsProps) {
  if (objectives.length === 0) {
    return (
      <Typography sx={{ color: "text.secondary", textAlign: "center", py: 4 }}>
        No objectives yet
      </Typography>
    );
  }

  return (
    <Stack>
      {objectives.map((o, i) => {
        const achieved = objAchieved(o);
        const status = pctStatus(achieved);
        return (
          <Stack
            key={o.id}
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              py: 1.375,
              borderBottom: i < objectives.length - 1 ? "1px solid" : "none",
              borderColor: "divider",
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 700 }}>{o.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {o.category === "organization" ? "Organization" : "Personal"} · {o.period}
              </Typography>
            </Box>
            <Box sx={{ width: 160, flexShrink: 0 }}>
              <ProgressBar value={achieved} tone={statusToTone(status)} />
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", justifyContent: "space-between", mt: 0.625 }}
              >
                <Typography variant="caption" color="text.secondary">
                  {achieved}%
                </Typography>
                <StatusChip status={status} />
              </Stack>
            </Box>
          </Stack>
        );
      })}
    </Stack>
  );
}

export default ObjectiveProgressRows;
