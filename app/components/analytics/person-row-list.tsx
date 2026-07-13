import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { PersonCell } from "@/app/components/ui/person-cell";

export type PersonRowListItem = {
  id: number | string;
  name: string;
  sub?: string;
  /** Right-aligned trailing content, e.g. a `StatusChip` or score badge. */
  right: ReactNode;
};

export type PersonRowListProps = {
  items: PersonRowListItem[];
  emptyMessage?: string;
};

/**
 * Shared row list — `PersonCell` + trailing content, divider between rows.
 * Port of prototype `.row-item` list markup, reused by Top Performers, Low
 * Performance Alerts, and Employees Needing Attention. Server-safe (no hooks).
 */
export function PersonRowList({ items, emptyMessage = "Nothing to show" }: PersonRowListProps) {
  if (items.length === 0) {
    return (
      <Box sx={{ color: "text.secondary", textAlign: "center", py: 4 }}>{emptyMessage}</Box>
    );
  }

  return (
    <Stack spacing={0}>
      {items.map((item, i) => (
        <Stack
          key={item.id}
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            py: 1.375,
            borderBottom: i < items.length - 1 ? "1px solid" : "none",
            borderColor: "divider",
          }}
        >
          <PersonCell name={item.name} sub={item.sub} />
          {item.right}
        </Stack>
      ))}
    </Stack>
  );
}

export default PersonRowList;
