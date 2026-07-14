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
import { PersonCell } from "@/app/components/ui/person-cell";
import { Tag } from "@/app/components/ui/tag";
import { Badge } from "@/app/components/ui/badge";
import { Stars } from "@/app/components/ui/stars";
import type { PeerReview } from "@/lib/types";

export type MyRequestsTabProps = {
  reviews: PeerReview[];
  currentUserName: string;
  onRequestReview: () => void;
};

/** "My Requests" — peer reviews the current user initiated. Port of prototype `myRequestsTab`. */
export function MyRequestsTab({ reviews, currentUserName, onRequestReview }: MyRequestsTabProps) {
  const mine = reviews.filter((r) => r.requestedBy === currentUserName);

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <Typography variant="interSemiBold" component="h3">
            My Requests
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Peer reviews you initiated
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onRequestReview}>
          + Request peer review
        </Button>
      </Stack>

      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Subject</TableCell>
              <TableCell>Reviewer</TableCell>
              <TableCell>Visibility</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Due</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mine.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>
                  <Typography color="text.secondary" sx={{ textAlign: "center", py: 3 }}>
                    You haven&apos;t requested any peer reviews yet.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              mine.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    <PersonCell name={r.subject} />
                  </TableCell>
                  <TableCell>{r.reviewer === currentUserName ? "You" : (r.reviewer ?? "—")}</TableCell>
                  <TableCell>
                    <Tag>{r.anonymous ? "Anonymous" : "Named"}</Tag>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Badge
                        tone={r.status === "completed" ? "blue" : "amber"}
                        label={r.status === "completed" ? "Completed" : "Pending"}
                      />
                      {r.status === "completed" && <Stars value={r.rating ?? 0} />}
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" color="text.secondary">
                      {r.due}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </SectionCard>
    </Stack>
  );
}

export default MyRequestsTab;
