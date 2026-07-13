"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { StatusChip } from "@/app/components/ui/status-chip";
import { statusToTone } from "@/app/components/analytics/objective-progress-rows";
import type { Objective } from "@/lib/types";

export type ObjectivesTableProps = {
  objectives: Objective[];
  onSelect: (id: number) => void;
  onCreate: () => void;
};

/**
 * "My Objectives" section head + table. Port of prototype `Views.objectives`.
 * Rows are clickable, opening the detail dialog for that objective.
 */
export function ObjectivesTable({ objectives, onSelect, onCreate }: ObjectivesTableProps) {
  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <Typography variant="interSemiBold" component="h2">
            My Objectives
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {objectives.length} objective{objectives.length === 1 ? "" : "s"} · Q3 2026
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onCreate}>
          + Create Objective
        </Button>
      </Stack>

      <SectionCard>
        <Box sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 640 }}>
            <TableHead>
              <TableRow>
                <TableCell>Objective</TableCell>
                <TableCell>Weight</TableCell>
                <TableCell>Target</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {objectives.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <Typography sx={{ color: "text.secondary", textAlign: "center", py: 4 }}>
                      No objectives yet
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                objectives.map((o) => (
                  <TableRow
                    key={o.id}
                    hover
                    onClick={() => onSelect(o.id)}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell>
                      <Typography sx={{ fontWeight: 700 }}>{o.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {o.period}
                      </Typography>
                    </TableCell>
                    <TableCell>{o.weight}%</TableCell>
                    <TableCell>{o.target}</TableCell>
                    <TableCell sx={{ minWidth: 150 }}>
                      <ProgressBar value={o.progress} tone={statusToTone(o.status)} />
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", textAlign: "right", mt: 0.5 }}
                      >
                        {o.progress}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={o.status} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Box>
      </SectionCard>
    </Stack>
  );
}

export default ObjectivesTable;
