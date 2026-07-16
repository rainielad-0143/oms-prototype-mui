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
import { StatusBadge } from "@/app/components/admin/admin-shared";
import type { Employee } from "@/lib/types";
import { SectionHeading } from "@/lib/theme/components";

export type UsersTabProps = {
  users: Employee[];
  onAssignEvaluator: (id: number) => void;
  onSync: () => void;
};

/**
 * Users tab — identity, role, department, and status are Central-DB-owned
 * (read-only); OMS only assigns each user's evaluator(s). Port of prototype
 * `usersTab`.
 */
export function UsersTab({ users, onAssignEvaluator, onSync }: UsersTabProps) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Users</SectionHeading>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography variant="body2" color="text.secondary">
              {users.length} users ·
            </Typography>
            <Badge tone="blue" label="Synced from Central DB" />
          </Stack>
        </Stack>
        <Button size="small" onClick={onSync}>
          ↻ Sync from Central DB
        </Button>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Identity, role, department, and status are owned by the Central DB (read-only here). OMS assigns which
        leader(s) evaluate each user.
      </Typography>
      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Evaluator</TableCell>
              <TableCell>OMS Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id} hover sx={{ cursor: "pointer" }} onClick={() => onAssignEvaluator(u.id)}>
                <TableCell>
                  <PersonCell name={u.name} sub={u.email} />
                </TableCell>
                <TableCell>{u.dept}</TableCell>
                <TableCell>
                  {u.evaluators?.length ? (
                    <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap", rowGap: 0.5 }}>
                      {u.evaluators.map((name) => (
                        <Tag key={name}>{name}</Tag>
                      ))}
                    </Stack>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      —
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Tag>{u.obsRole === "leader" ? "Leader" : "Employee"}</Tag>
                </TableCell>
                <TableCell>
                  <StatusBadge active={u.active} />
                </TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAssignEvaluator(u.id);
                    }}
                  >
                    Assign Evaluator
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

export default UsersTab;
