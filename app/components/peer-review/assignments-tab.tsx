"use client";

import { useMemo, useState } from "react";
import AutorenewIcon from "@mui/icons-material/Autorenew";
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
import { StatTile } from "@/app/components/ui/stat-tile";
import { AssignmentFilterBar } from "./assignment-filter-bar";
import { AssignmentPager } from "./assignment-pager";
import { AssignmentRow } from "./assignment-row";
import { AssignmentsEmptyState } from "./assignments-empty-state";
import { statusOf } from "./assignment-status";
import { DEFAULT_ASSIGNMENT_FILTERS, type AssignmentFilters } from "./assignment-filters";
import type { EvalCycle, PeerReview } from "@/lib/types";

const GROUPS_PER_PAGE = 10;

export type AssignmentsTabProps = {
  /** Assignments across the projects this leader leads, for the selected cycle. */
  reviews: PeerReview[];
  cycles: EvalCycle[];
  cycleId: string;
  onCycleChange: (id: string) => void;
  currentUserName: string;
  onGenerate: () => void;
  onRemoveReviewer: (id: number) => void;
  showToast: (message: string) => void;
};

/**
 * Leader "Assignments" — results + status grid across the leader's projects.
 * One row per employee: Result (anonymous avg rating), Progress, Status;
 * expand for reviewer progress + anonymous per-criterion breakdown. Rows are
 * grouped by employee and paginated 10/page. Port of prototype
 * `assignmentsTab`.
 */
export function AssignmentsTab({
  reviews,
  cycles,
  cycleId,
  onCycleChange,
  currentUserName,
  onGenerate,
  onRemoveReviewer,
  showToast,
}: AssignmentsTabProps) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<AssignmentFilters>(DEFAULT_ASSIGNMENT_FILTERS);
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const cycleLabel = cycles.find((c) => c.id === cycleId)?.label ?? cycleId;

  const projectOptions = useMemo(
    () => [...new Set(reviews.map((r) => r.projectName).filter((p): p is string => Boolean(p)))].sort(),
    [reviews],
  );
  const subjectOptions = useMemo(() => [...new Set(reviews.map((r) => r.subject))].sort(), [reviews]);
  const safeProject = filters.project === "all" || projectOptions.includes(filters.project) ? filters.project : "all";
  const safeSubject = filters.subject === "all" || subjectOptions.includes(filters.subject) ? filters.subject : "all";

  const q = search.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      reviews.filter(
        (r) =>
          (safeProject === "all" || r.projectName === safeProject) &&
          (safeSubject === "all" || r.subject === safeSubject) &&
          (filters.status === "all" || statusOf(r) === filters.status) &&
          (!q || r.subject.toLowerCase().includes(q) || (r.reviewer ?? "").toLowerCase().includes(q)),
      ),
    [reviews, safeProject, safeSubject, filters.status, q],
  );

  const total = filtered.length;
  const completedCount = filtered.filter((r) => statusOf(r) === "completed").length;
  const pendingCount = filtered.filter((r) => statusOf(r) === "pending").length;
  const overdueCount = filtered.filter((r) => statusOf(r) === "overdue").length;
  const completionRate = total ? Math.round((completedCount / total) * 100) : 0;

  const groups = useMemo(() => {
    const map = new Map<string, PeerReview[]>();
    filtered.forEach((r) => {
      const list = map.get(r.subject);
      if (list) list.push(r);
      else map.set(r.subject, [r]);
    });
    return map;
  }, [filtered]);
  const subjects = [...groups.keys()].sort();
  const totalPages = Math.max(1, Math.ceil(subjects.length / GROUPS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * GROUPS_PER_PAGE;
  const pageSubjects = subjects.slice(start, start + GROUPS_PER_PAGE);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };
  const handleApplyFilters = (nextFilters: AssignmentFilters, nextCycleId: string) => {
    setFilters(nextFilters);
    if (nextCycleId !== cycleId) onCycleChange(nextCycleId);
    setPage(1);
  };
  const handleClearFilters = () => {
    setFilters(DEFAULT_ASSIGNMENT_FILTERS);
    setSearch("");
    setPage(1);
  };

  return (
    <Stack spacing={2}>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 1 }}
      >
        <Stack spacing={0.25}>
          <Typography variant="interSemiBold" component="h3">
            Assignments
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {cycleLabel} cycle · peer-review results & status across your team
          </Typography>
        </Stack>
        <Button variant="contained" size="small" startIcon={<AutorenewIcon fontSize="small" />} onClick={onGenerate}>
          Generate assignments
        </Button>
      </Stack>

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 2 }}>
        <StatTile label="Total Assignments" value={total} />
        <StatTile label="Pending" value={pendingCount} />
        <StatTile label="Completed" value={completedCount} />
        <StatTile label="Overdue" value={overdueCount} />
        <StatTile label="Completion Rate" value={`${completionRate}%`} />
      </Box>

      <AssignmentFilterBar
        search={search}
        onSearchChange={handleSearchChange}
        filters={{ project: safeProject, subject: safeSubject, status: filters.status }}
        cycleId={cycleId}
        cycles={cycles}
        projectOptions={projectOptions}
        subjectOptions={subjectOptions}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />

      {subjects.length === 0 ? (
        <AssignmentsEmptyState
          noAssignments={reviews.length === 0}
          cycleLabel={cycleLabel}
          onGenerate={onGenerate}
          onClearFilters={handleClearFilters}
        />
      ) : (
        <SectionCard>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Employee</TableCell>
                <TableCell>Project(s)</TableCell>
                <TableCell>Result</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Status</TableCell>
                <TableCell aria-hidden />
              </TableRow>
            </TableHead>
            <TableBody>
              {pageSubjects.map((subject) => (
                <AssignmentRow
                  key={subject}
                  subject={subject}
                  items={groups.get(subject) ?? []}
                  currentUserName={currentUserName}
                  expanded={Boolean(expanded[subject])}
                  onToggle={() => setExpanded((prev) => ({ ...prev, [subject]: !prev[subject] }))}
                  onExpand={() => setExpanded((prev) => ({ ...prev, [subject]: true }))}
                  onRemoveReviewer={onRemoveReviewer}
                  showToast={showToast}
                />
              ))}
            </TableBody>
          </Table>
        </SectionCard>
      )}

      {subjects.length > GROUPS_PER_PAGE && (
        <AssignmentPager
          start={start + 1}
          end={Math.min(start + GROUPS_PER_PAGE, subjects.length)}
          total={subjects.length}
          page={safePage}
          totalPages={totalPages}
          onPrev={() => setPage(safePage - 1)}
          onNext={() => setPage(safePage + 1)}
        />
      )}
    </Stack>
  );
}

export default AssignmentsTab;
