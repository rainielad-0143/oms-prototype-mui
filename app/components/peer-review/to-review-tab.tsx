"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Badge } from "@/app/components/ui/badge";
import { ReviewDoneCard } from "@/app/components/peer-review/review-done-card";
import { Tag } from "@/app/components/ui/tag";
import { TODAY } from "@/lib/data/projects";
import type { PeerReview } from "@/lib/types";
import { EmptyStateText } from "@/lib/theme/components";

export type ToReviewTabProps = {
  reviews: PeerReview[];
  currentUserName: string;
  /** The cycle currently selected in the top bar — scopes both lists. */
  cycleId: string;
  onWriteReview: (id: number) => void;
};

const isOverdue = (r: PeerReview) => r.status === "pending" && r.due < TODAY;

/** Groups pending assignments by project, overdue items first within each group. */
function groupByProject(items: PeerReview[]): [string, PeerReview[]][] {
  const order: string[] = [];
  const groups = new Map<string, PeerReview[]>();
  items.forEach((r) => {
    const key = r.projectName ?? "Other";
    if (!groups.has(key)) {
      groups.set(key, []);
      order.push(key);
    }
    groups.get(key)!.push(r);
  });
  return order.map((key) => {
    const group = [...groups.get(key)!].sort((a, b) => Number(isOverdue(b)) - Number(isOverdue(a)));
    return [key, group];
  });
}

/**
 * "To Review" — assignments where the current user is the reviewer, scoped
 * to the selected cycle. Pending/overdue assignments are grouped by project;
 * completed ones are listed separately with results withheld (v2
 * confidentiality — see `ReviewDoneCard`). Port of prototype `toReviewTab`,
 * reworked onto the cycle/project assignment model.
 */
export function ToReviewTab({ reviews, currentUserName, cycleId, onWriteReview }: ToReviewTabProps) {
  const mine = reviews.filter((r) => r.reviewer === currentUserName && r.cycleId === cycleId);
  const pending = mine.filter((r) => r.status === "pending");
  const done = mine.filter((r) => r.status === "completed");
  const groups = groupByProject(pending);
  const overdueCount = pending.filter(isOverdue).length;

  return (
    <Stack spacing={2}>
      <Stack spacing={0.25}>
        <Typography variant="interSemiBold" component="h3">
          To Review
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {pending.length} pending{overdueCount > 0 ? ` (${overdueCount} overdue)` : ""} · {done.length} completed
        </Typography>
      </Stack>

      {groups.length === 0 ? (
        <SectionCard>
          <EmptyStateText>No pending reviews assigned to you this cycle.</EmptyStateText>
        </SectionCard>
      ) : (
        groups.map(([projectName, items]) => (
          <Stack key={projectName} spacing={1.5}>
            <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
              <Typography component="span" variant="body2" color="text.secondary">
                Project ·{" "}
              </Typography>
              {projectName}
            </Typography>
            <Stack spacing={1.5}>
              {items.map((r) => (
                <SectionCard key={r.id}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
                  >
                    <PersonCell name={r.subject} />
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      {r.anonymous && <Tag>Anonymous</Tag>}
                      <Badge tone={isOverdue(r) ? "red" : "amber"} label={isOverdue(r) ? "Overdue" : "Pending"} />
                      <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
                        Due {r.due}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="row" sx={{ justifyContent: "flex-end", mt: 1.5 }}>
                    <Button size="small" variant="contained" onClick={() => onWriteReview(r.id)}>
                      Write review
                    </Button>
                  </Stack>
                </SectionCard>
              ))}
            </Stack>
          </Stack>
        ))
      )}

      {done.length > 0 && (
        <Stack spacing={1.5}>
          <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
            Completed by you
          </Typography>
          <Stack spacing={1.5}>
            {done.map((r) => (
              <ReviewDoneCard key={r.id} review={r} />
            ))}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}

export default ToReviewTab;
