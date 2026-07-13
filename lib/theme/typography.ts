import type { ThemeOptions } from "@mui/material/styles";

// Static typography scale — identical across all 4 palettes (only colors
// change per theme, handled separately by `createAppTheme`). Extracted from
// the original app/components/theme-provider.tsx `createTheme()` call.

export const FONT_FAMILY = 'var(--font-inter), "Inter", Helvetica, Arial, sans-serif';

export const typography: ThemeOptions["typography"] = {
  fontFamily: FONT_FAMILY,
  h1: {
    fontFamily: FONT_FAMILY,
    fontSize: "60px",
    fontWeight: 400,
    lineHeight: "60px",
    letterSpacing: "0px",
  },
  h2: {
    fontFamily: FONT_FAMILY,
    fontSize: "34px",
    fontWeight: 700,
    lineHeight: "40.8px",
    letterSpacing: "-0.68px",
  },
  h3: {
    fontFamily: FONT_FAMILY,
    fontSize: "28px",
    fontWeight: 800,
    lineHeight: "35px",
    letterSpacing: "-0.84px",
  },
  h4: {
    fontFamily: FONT_FAMILY,
    fontSize: "18px",
    fontWeight: 600,
    lineHeight: "22.5px",
    letterSpacing: "-0.36px",
  },
  subtitle1: {
    fontFamily: FONT_FAMILY,
    fontSize: "15px",
    fontWeight: 500,
    lineHeight: 1.2,
    letterSpacing: "0px",
  },
  subtitle2: {
    fontFamily: FONT_FAMILY,
    fontSize: "12px",
    fontWeight: 600,
    lineHeight: "18px",
    letterSpacing: "0.48px",
    textTransform: "uppercase",
  },
  body1: {
    fontFamily: FONT_FAMILY,
    fontSize: "15px",
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: "0px",
  },
  body2: {
    fontFamily: FONT_FAMILY,
    fontSize: "13px",
    fontWeight: 600,
    lineHeight: "18.2px",
    letterSpacing: "0px",
  },
  button: {
    fontFamily: FONT_FAMILY,
    fontSize: "15px",
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: "0px",
    textTransform: "none",
  },
  caption: {
    fontFamily: FONT_FAMILY,
    fontSize: "11px",
    fontWeight: 700,
    lineHeight: "16.5px",
    letterSpacing: "0.66px",
    textTransform: "uppercase",
  },
  interBoldHero: {
    fontFamily: FONT_FAMILY,
    fontSize: "34px",
    fontWeight: 700,
    lineHeight: "40.8px",
    letterSpacing: "-0.68px",
  },
  interExtraBold: {
    fontFamily: FONT_FAMILY,
    fontSize: "28px",
    fontWeight: 800,
    lineHeight: "35px",
    letterSpacing: "-0.84px",
  },
  interMedium: {
    fontFamily: FONT_FAMILY,
    fontSize: "15px",
    fontWeight: 500,
    lineHeight: 1.2,
    letterSpacing: "0px",
  },
  interSemiBold: {
    fontFamily: FONT_FAMILY,
    fontSize: "18px",
    fontWeight: 600,
    lineHeight: "22.5px",
    letterSpacing: "-0.36px",
  },
  interSemiBoldUnderline: {
    fontFamily: FONT_FAMILY,
    fontSize: "13px",
    fontWeight: 600,
    lineHeight: "18.2px",
    letterSpacing: "0px",
    textDecoration: "underline",
  },
  interBoldUpper: {
    fontFamily: FONT_FAMILY,
    fontSize: "11px",
    fontWeight: 700,
    lineHeight: "16.5px",
    letterSpacing: "0.66px",
    textTransform: "uppercase",
  },
  interSemiBoldUpper: {
    fontFamily: FONT_FAMILY,
    fontSize: "12px",
    fontWeight: 600,
    lineHeight: "18px",
    letterSpacing: "0.48px",
    textTransform: "uppercase",
  },
  interDisplay: {
    fontFamily: FONT_FAMILY,
    fontSize: "60px",
    fontWeight: 400,
    lineHeight: "60px",
    letterSpacing: "0px",
  },
};
