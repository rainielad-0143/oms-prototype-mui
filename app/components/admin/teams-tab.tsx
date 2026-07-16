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
import { Tag } from "@/app/components/ui/tag";
import { StatusBadge } from "@/app/components/admin/admin-shared";
import type { Team } from "@/lib/types";
import { SectionHeading } from "@/lib/theme/components";

export type TeamsTabProps = {
  teams: Team[];
  onAdd: () => void;
  onManage: (id: number) => void;
};

/** Teams tab — membership & department mapping. Port of prototype `teamsTab`. */
export function TeamsTab({ teams, onAdd, onManage }: TeamsTabProps) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Teams</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            {teams.length} teams · membership &amp; department mapping
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onAdd}>
          + Add Team
        </Button>
      </Stack>
      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Team</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Lead</TableCell>
              <TableCell>Members</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {teams.map((t) => (
              <TableRow key={t.id} hover sx={{ cursor: "pointer" }} onClick={() => onManage(t.id)}>
                <TableCell>
                  <Typography sx={{ fontWeight: 700 }}>{t.name}</Typography>
                </TableCell>
                <TableCell>
                  <Tag>{t.department}</Tag>
                </TableCell>
                <TableCell>{t.lead}</TableCell>
                <TableCell>{t.members.length}</TableCell>
                <TableCell>
                  <StatusBadge active={t.active} />
                </TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      onManage(t.id);
                    }}
                  >
                    Manage
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SectionCard>
    </Stack>
  );
}

export default TeamsTab;
