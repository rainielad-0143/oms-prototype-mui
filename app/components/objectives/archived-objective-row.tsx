"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DashboardCard } from "@/lib/theme/components";
import { Tag } from "@/app/components/ui/tag";
import type { Objective } from "@/lib/types";

export type ArchivedObjectiveRowProps = {
  objective: Objective;
  onRestore: (id: number) => void;
};

/**
 * Compact read-only row for an archived objective, with a Restore action.
 * Port of prototype `archivedRow` (views-objectives.js).
 */
export function ArchivedObjectiveRow({ objective, onRestore }: ArchivedObjectiveRowProps) {
  return (
    <DashboardCard sx={{ opacity: 0.75 }}>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography sx={{ fontWeight: 700 }}>{objective.title}</Typography>
            <Tag>{objective.category === "organization" ? "Org" : "Personal"}</Tag>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Archived · self {objective.selfPercent != null ? `${objective.selfPercent}%` : "—"}
          </Typography>
        </Stack>
        <Button size="small" onClick={() => onRestore(objective.id)}>
          Restore
        </Button>
      </Stack>
    </DashboardCard>
  );
}

export default ArchivedObjectiveRow;
