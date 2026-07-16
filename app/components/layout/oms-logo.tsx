import { SvgIcon, type SvgIconProps } from "@mui/material";

/**
 * OMS brand mark — the "colony of objectives" glyph (ported from the prototype
 * shell/login). Presentational only; inherits size via `fontSize` and color via
 * `currentColor`, so callers set color through the theme (e.g. `color="primary"`
 * or `sx={{ color: "primary.main" }}`). Replaces the old `◆` diamond glyph.
 */
export function OmsLogo(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" titleAccess="OMS" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
        <path d="M11 3.7 L9 1.7" />
        <path d="M13 3.7 L15 1.7" />
        <path d="M10.4 9 L5.5 6.6" />
        <path d="M13.6 9 L18.5 6.6" />
        <path d="M10.1 10.4 L4.8 10.4" />
        <path d="M13.9 10.4 L19.2 10.4" />
        <path d="M10.4 11.6 L5.9 14.4" />
        <path d="M13.6 11.6 L18.1 14.4" />
      </g>
      <g fill="currentColor">
        <rect x="11.35" y="6.6" width="1.3" height="2.2" rx=".5" />
        <rect x="11.25" y="11.4" width="1.5" height="1.6" rx=".5" />
        <circle cx="12" cy="5" r="2.3" />
        <circle cx="12" cy="10" r="2" />
        <ellipse cx="12" cy="16.4" rx="3.2" ry="4.2" />
      </g>
    </SvgIcon>
  );
}

export default OmsLogo;
