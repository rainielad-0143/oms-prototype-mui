import { Box, type BoxProps } from "@mui/material";

type OmsLogoProps = {
  /** Rendered width/height in px (square mark). Defaults to the sidebar size. */
  size?: number;
  sx?: BoxProps["sx"];
};

/**
 * OMS brand mark — ported from the prototype shell/login as a static PNG
 * asset (`public/oms-logo-mark.png`, delta v2 patch), replacing the earlier
 * inline "colony of objectives" SVG glyph. Presentational only; callers set
 * the rendered size via `size` (defaults to the sidebar's 40px mark).
 */
export function OmsLogo({ size = 40, sx }: OmsLogoProps) {
  return (
    <Box
      component="img"
      src="/oms-logo-mark.png"
      alt="OMS logo"
      title="OMS — the colony of objectives"
      sx={{ width: size, height: size, objectFit: "contain", display: "block", flexShrink: 0, ...sx }}
    />
  );
}

export default OmsLogo;
