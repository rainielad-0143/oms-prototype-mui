"use client";

import { useState, type MouseEvent } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Tag } from "@/app/components/ui/tag";
import { Badge } from "@/app/components/ui/badge";
import { Stars } from "@/app/components/ui/stars";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { AssignmentDetail } from "./assignment-detail";
import { statusOf } from "./assignment-status";
import type { PeerReview } from "@/lib/types";

export type AssignmentRowProps = {
  subject: string;
  /** All (filtered) assignments where `subject` is being reviewed, this cycle. */
  items: PeerReview[];
  currentUserName: string;
  expanded: boolean;
  onToggle: () => void;
  /** Forces the row open (row-actions "View reviews"), distinct from `onToggle`. */
  onExpand: () => void;
  /** Removes a single reviewer assignment (per-reviewer "✕" in the detail). */
  onRemoveReviewer: (id: number) => void;
  showToast: (message: string) => void;
};

/**
 * One employee's summary row on the leader Assignments grid, plus its
 * collapsible detail (reviewer progress + anonymous criterion breakdown) and
 * a row-actions "⋯" menu (View reviews / Send reminder / Reassign reviewer /
 * View history — mock actions, port of prototype `openAsgActions`). Result =
 * anonymous average rating across completed reviews. Port of prototype's
 * per-subject group row in `assignmentsTab`.
 */
export function AssignmentRow({
  subject,
  items,
  currentUserName,
  expanded,
  onToggle,
  onExpand,
  onRemoveReviewer,
  showToast,
}: AssignmentRowProps) {
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const openMenu = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
  };
  const closeMenu = () => setMenuAnchor(null);

  const handleAction = (action: "view" | "remind" | "reassign" | "history") => {
    closeMenu();
    switch (action) {
      case "view":
        onExpand();
        break;
      case "remind":
        showToast(`Reminder sent to ${subject}'s pending reviewers.`);
        break;
      case "reassign":
        showToast(`Reassign reviewer for ${subject} — coming in the full build.`);
        break;
      case "history":
        showToast(`No earlier-cycle history for ${subject} yet (prototype).`);
        break;
    }
  };

  const sorted = [...items].sort((a, b) => (a.reviewer ?? "").localeCompare(b.reviewer ?? ""));
  const total = sorted.length;
  const doneItems = sorted.filter((r) => statusOf(r) === "completed");
  const completed = doneItems.length;
  const overdue = sorted.filter((r) => statusOf(r) === "overdue").length;
  const pending = total - completed - overdue;
  const pct = total ? Math.round((completed / total) * 100) : 0;
  const projectNames = [...new Set(sorted.map((r) => r.projectName).filter((p): p is string => Boolean(p)))];
  const avg = completed ? doneItems.reduce((sum, r) => sum + (r.rating ?? 0), 0) / completed : 0;

  const tone = overdue ? "red" : completed === total ? "green" : "amber";
  const label = overdue ? "Overdue" : completed === total ? "Complete" : "In progress";

  return (
    <>
      <TableRow hover onClick={onToggle} sx={{ cursor: "pointer" }}>
        <TableCell>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <ExpandMoreIcon
              fontSize="small"
              sx={{
                color: "text.disabled",
                transform: expanded ? "rotate(180deg)" : "none",
                transition: (theme) =>
                  theme.transitions.create("transform", { duration: theme.transitions.duration.shortest }),
              }}
            />
            <PersonCell name={subject} />
          </Stack>
        </TableCell>
        <TableCell>
          <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap", rowGap: 0.5 }}>
            {projectNames.map((name) => (
              <Tag key={name}>{name}</Tag>
            ))}
          </Stack>
        </TableCell>
        <TableCell>
          {completed ? (
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Stars value={Math.round(avg)} size={16} />
              <Typography sx={{ fontWeight: 700 }}>{avg.toFixed(1)}</Typography>
            </Stack>
          ) : (
            <Typography variant="body2" color="text.secondary">
              Awaiting results
            </Typography>
          )}
        </TableCell>
        <TableCell sx={{ minWidth: 170 }}>
          <ProgressBar value={pct} tone={tone} />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
            {completed}/{total} completed
            {pending ? ` · ${pending} pending` : ""}
            {overdue ? ` · ${overdue} overdue` : ""}
          </Typography>
        </TableCell>
        <TableCell>
          <Badge tone={tone} label={label} />
        </TableCell>
        <TableCell align="right" sx={{ width: 48 }}>
          <IconButton size="small" aria-label={`Actions for ${subject}`} onClick={openMenu}>
            <MoreHorizIcon fontSize="small" />
          </IconButton>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={closeMenu}>
            <MenuItem onClick={() => handleAction("view")}>View reviews</MenuItem>
            <MenuItem onClick={() => handleAction("remind")}>Send reminder</MenuItem>
            <MenuItem onClick={() => handleAction("reassign")}>Reassign reviewer</MenuItem>
            <MenuItem onClick={() => handleAction("history")}>View history</MenuItem>
          </Menu>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={6} sx={{ p: 0, borderBottom: expanded ? undefined : "none" }}>
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <AssignmentDetail
              items={sorted}
              doneItems={doneItems}
              currentUserName={currentUserName}
              onRemoveReviewer={onRemoveReviewer}
            />
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default AssignmentRow;
