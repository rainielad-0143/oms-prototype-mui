import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { SectionCard } from "@/app/components/ui/section-card";
import { EmptyStateText } from "@/lib/theme/components";

export type AssignmentsEmptyStateProps = {
  /** True when the leader has no assignments at all this cycle (vs. filters excluding everything). */
  noAssignments: boolean;
  cycleLabel: string;
  onGenerate: () => void;
  onClearFilters: () => void;
};

/**
 * Empty state for the leader Assignments grid — offers "Generate assignments"
 * when the cycle has none yet, or "Clear filters" when filters exclude
 * everything.
 */
export function AssignmentsEmptyState({
  noAssignments,
  cycleLabel,
  onGenerate,
  onClearFilters,
}: AssignmentsEmptyStateProps) {
  return (
    <SectionCard>
      <EmptyStateText>
        {noAssignments ? "No assignments yet for projects you lead this cycle." : "No assignments match your filters."}
      </EmptyStateText>
      <Stack direction="row" sx={{ justifyContent: "center", mt: 1.5 }}>
        {noAssignments ? (
          <Button size="small" variant="contained" onClick={onGenerate}>
            Generate for {cycleLabel}
          </Button>
        ) : (
          <Button size="small" onClick={onClearFilters}>
            Clear filters
          </Button>
        )}
      </Stack>
    </SectionCard>
  );
}

export default AssignmentsEmptyState;
