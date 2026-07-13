// Formatting + presentational helper utilities.
// Typed port of the `UI` helpers in prototype/app.js that are pure data->string
// transforms (no DOM/markup). Component-shaped helpers (badges, bars, etc.)
// live as React components in app/components/ui/*.

const AVATAR_COLORS = [
  "#6c5ce7",
  "#0ea5e9",
  "#f59e0b",
  "#ef4444",
  "#10b981",
  "#ec4899",
  "#8b5cf6",
  "#14b8a6",
] as const;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** Deterministic hash-based color for an avatar, seeded by name/initials. */
export function avatarColor(seed: string): string {
  let hash = 0;
  for (const ch of String(seed)) {
    hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/** Uppercase initials from a full name, e.g. "Abdul Palala" -> "AP". */
export function initials(name: string): string {
  return String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2);
}

/** Human date/time for display, e.g. "Jul 15, 2026 · 9:00 AM". */
export function fmtDateTime(dateStr: string, timeStr?: string): string {
  const [y, m, d] = String(dateStr).split("-").map(Number);
  let out = `${MONTHS[(m || 1) - 1]} ${d}, ${y}`;
  if (timeStr) {
    const [hRaw, min] = String(timeStr).split(":").map(Number);
    const ap = hRaw >= 12 ? "PM" : "AM";
    const h = hRaw % 12 || 12;
    out += ` · ${h}:${String(min).padStart(2, "0")} ${ap}`;
  }
  return out;
}

/** Build an "Add to Google Calendar" template URL. No backend/OAuth needed. */
export function googleCalUrl(
  title: string,
  dateStr: string,
  timeStr: string | undefined,
  durationMin: number | undefined,
  details: string | undefined,
  guestEmail?: string,
): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const [y, mo, d] = String(dateStr).split("-").map(Number);
  const [h, mi] = String(timeStr || "09:00").split(":").map(Number);
  const start = new Date(y, (mo || 1) - 1, d, h || 0, mi || 0, 0);
  const end = new Date(start.getTime() + (durationMin || 30) * 60000);
  const stamp = (dt: Date) =>
    `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(
      dt.getMinutes(),
    )}00`;

  const params = [
    "action=TEMPLATE",
    `text=${encodeURIComponent(title || "Performance Feedback")}`,
    `dates=${stamp(start)}/${stamp(end)}`,
    `details=${encodeURIComponent(details || "")}`,
  ];
  if (guestEmail) params.push(`add=${encodeURIComponent(guestEmail)}`);
  return `https://calendar.google.com/calendar/render?${params.join("&")}`;
}
