import type { Theme } from "@mui/material/styles";

/**
 * Performance-band -> color for `Donut` segments. Port of prototype
 * `BAND_COLORS` (`Exceeds`/`Meets`/`Below`/`At Risk`), mapped 1:1 to theme
 * tokens (green-deep/lime/donut-amber/red).
 */
export function bandColor(band: string, theme: Theme): string {
  const map: Record<string, string> = {
    Exceeds: theme.palette.brand.forest,
    Meets: theme.palette.brand.lime,
    Below: theme.palette.brand.donutAmber,
    "At Risk": theme.palette.error.main,
  };
  return map[band] ?? theme.palette.text.disabled;
}
