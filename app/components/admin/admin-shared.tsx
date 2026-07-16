import { Badge } from "@/app/components/ui/badge";

/** Replaces prototype `statusBadge(active)` — Active (green) / Inactive (gray). */
export function StatusBadge({ active }: { active: boolean }) {
  return active ? <Badge tone="green" label="Active" /> : <Badge tone="gray" label="Inactive" />;
}

/** Replaces prototype `nextId(arr)` — next sequential id for a locally-managed collection. */
export function nextId(items: { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

/**
 * Slugifies a connector name into an id, disambiguating collisions by
 * appending the collection size. Port of prototype `admin-connectors.js`'s
 * inline slug logic in `openConfig`'s save handler.
 */
export function nextConnectorId(name: string, existing: { id: string }[]): string {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "connector";
  return existing.some((c) => c.id === base) ? `${base}-${existing.length + 1}` : base;
}

/**
 * Next sequential peer-review criterion id ("c1", "c2", …), derived from the
 * highest numeric suffix in the existing collection. Port of prototype
 * `views-admin.js`'s `nextCritId`.
 */
export function nextCritId(items: { id: string }[]): string {
  const max = items.reduce((m, item) => Math.max(m, Number(String(item.id).replace(/\D/g, "")) || 0), 0);
  return `c${max + 1}`;
}
