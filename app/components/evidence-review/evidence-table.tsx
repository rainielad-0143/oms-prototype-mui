"use client";

import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Tag } from "@/app/components/ui/tag";
import { Badge } from "@/app/components/ui/badge";
import type { EvidenceSource } from "@/lib/types";

export type EvidenceRow = {
  objId: number;
  index: number;
  owner: string;
  objectiveTitle: string;
  src: EvidenceSource;
  text: string;
  curated?: boolean;
};

export type EvidenceTableProps = {
  rows: EvidenceRow[];
  onToggleCurated: (objId: number, index: number) => void;
  onRemove: (objId: number, index: number) => void;
};

/**
 * Evidence review table — one row per evidence item across the team's
 * current-period objectives. Port of prototype `Views.evidence` table.
 */
export function EvidenceTable({ rows, onToggleCurated, onRemove }: EvidenceTableProps) {
  return (
    <SectionCard>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Owner</TableCell>
            <TableCell>Objective</TableCell>
            <TableCell>Source</TableCell>
            <TableCell>Evidence</TableCell>
            <TableCell>Status</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow key={`${row.objId}:${row.index}`}>
                <TableCell>
                  <PersonCell name={row.owner} />
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontWeight: 700 }}>{row.objectiveTitle}</Typography>
                </TableCell>
                <TableCell>
                  <Tag>{row.src}</Tag>
                </TableCell>
                <TableCell>{row.text}</TableCell>
                <TableCell>
                  {row.curated ? <Badge tone="green" label="Curated" /> : <Badge tone="gray" label="Uncurated" />}
                </TableCell>
                <TableCell align="right">
                  <Button size="small" onClick={() => onToggleCurated(row.objId, row.index)}>
                    {row.curated ? "Uncurate" : "Mark curated"}
                  </Button>
                  <Button size="small" color="error" onClick={() => onRemove(row.objId, row.index)}>
                    Remove
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} align="center">
                <Typography color="text.secondary" variant="body2">
                  No evidence attached to team objectives this half-year.
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </SectionCard>
  );
}

export default EvidenceTable;
