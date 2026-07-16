import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type AssignmentPagerProps = {
  /** 1-based index of the first shown group. */
  start: number;
  /** 1-based index of the last shown group. */
  end: number;
  total: number;
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
};

/** Pager for the leader Assignments grid — paginates over employee groups (10/page). */
export function AssignmentPager({ start, end, total, page, totalPages, onPrev, onNext }: AssignmentPagerProps) {
  return (
    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
      <Typography variant="body2" color="text.secondary">
        Employees {start}–{end} of {total}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Button size="small" disabled={page <= 1} onClick={onPrev}>
          Prev
        </Button>
        <Typography variant="body2" color="text.secondary">
          Page {page} of {totalPages}
        </Typography>
        <Button size="small" disabled={page >= totalPages} onClick={onNext}>
          Next
        </Button>
      </Stack>
    </Stack>
  );
}

export default AssignmentPager;
