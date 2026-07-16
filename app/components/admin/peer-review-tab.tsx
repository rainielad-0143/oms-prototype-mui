"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import type { PeerReviewCriterion } from "@/lib/types";
import { SectionHeading } from "@/lib/theme/components";

export type PeerReviewTabProps = {
  criteria: PeerReviewCriterion[];
  onAdd: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

/**
 * Peer Review Template tab — the single global set of rated criteria applied
 * to every peer review. Port of prototype `peerReviewTab`.
 */
export function PeerReviewTab({ criteria, onAdd, onEdit, onDelete }: PeerReviewTabProps) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Peer Review Template</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            {criteria.length} rated criteria · applied to every peer review
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onAdd}>
          + Add criterion
        </Button>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Each criterion appears as a 1–5 star rating in every reviewer&rsquo;s Write review form. Editing here shapes
        new reviews; reviews already submitted keep the criteria they were scored on.
      </Typography>
      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: 48 }}>#</TableCell>
              <TableCell>Criterion</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {criteria.length ? (
              criteria.map((c, idx) => (
                <TableRow key={c.id}>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {idx + 1}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 700 }}>{c.label}</Typography>
                    {c.description && (
                      <Typography variant="caption" color="text.secondary">
                        {c.description}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => onEdit(c.id)} sx={{ mr: 1 }}>
                      Edit
                    </Button>
                    <Button size="small" color="error" onClick={() => onDelete(c.id)}>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No criteria yet — add one so reviewers have something to rate.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </SectionCard>
    </Stack>
  );
}

export default PeerReviewTab;
