import { Badge } from "@/app/components/ui/badge";

/** Replaces prototype `statusBadge(active)` — Active (green) / Inactive (gray). */
export function StatusBadge({ active }: { active: boolean }) {
  return active ? <Badge tone="green" label="Active" /> : <Badge tone="gray" label="Inactive" />;
}

/** Replaces prototype `nextId(arr)` — next sequential id for a locally-managed collection. */
export function nextId(items: { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
