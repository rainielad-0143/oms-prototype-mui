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
  onManage: (id: number) => void;
  onSync: () => void;
};

/**
 * Users tab — identity (name/email/manager) is Central-DB-owned (read-only);
 * OBS manages access role, department, and status. Port of prototype `usersTab`.
 */
export function UsersTab({ users, onManage, onSync }: UsersTabProps) {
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
        Identity (name, email, manager) is owned by the Central DB. OBS manages access role, department, and status.
      </Typography>
      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Manager</TableCell>
              <TableCell>OBS Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id} hover sx={{ cursor: "pointer" }} onClick={() => onManage(u.id)}>
                <TableCell>
                  <PersonCell name={u.name} sub={u.email} />
                </TableCell>
                <TableCell>{u.dept}</TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {u.manager || "—"}
                  </Typography>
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
                      onManage(u.id);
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

export default UsersTab;
