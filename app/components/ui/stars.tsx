import { Box } from "@mui/material";
import type { KeyboardEvent } from "react";

// Prototype `.star`/`.star.on` colors — a dedicated gold accent, distinct from
// the theme's status-amber (used for badges), so kept as literal hex here.
const FILLED = "#f5b301";
const EMPTY = "#d7dae2";

export type StarsProps = {
  /** Rating 0-5 (0 renders all stars empty). */
  value: number;
  /** Presence makes the stars an interactive 1-5 picker; omit for read-only display. */
  onChange?: (value: number) => void;
  size?: number;
};

/**
 * Replaces prototype `peerStars`/`peerStarsInput`. Server-safe when read-only
 * (no `onChange`, no hooks) — interactive usage only needs a client parent.
 */
export function Stars({ value, onChange, size = 20 }: StarsProps) {
  const interactive = Boolean(onChange);

  return (
    <Box
      sx={{ display: "inline-flex", gap: "3px" }}
      role={interactive ? "radiogroup" : undefined}
      aria-label={interactive ? "Rating" : `Rating: ${value} of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Box
          key={n}
          component="span"
          onClick={interactive ? () => onChange?.(n) : undefined}
          onKeyDown={
            interactive
              ? (event: KeyboardEvent) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onChange?.(n);
                  }
                }
              : undefined
          }
          role={interactive ? "radio" : undefined}
          aria-checked={interactive ? n === value : undefined}
          aria-label={interactive ? `${n} star${n > 1 ? "s" : ""}` : undefined}
          tabIndex={interactive ? 0 : undefined}
          sx={{
            fontSize: size,
            lineHeight: 1,
            color: n <= value ? FILLED : EMPTY,
            cursor: interactive ? "pointer" : "default",
            userSelect: "none",
          }}
        >
          ★
        </Box>
      ))}
    </Box>
  );
}

export default Stars;
