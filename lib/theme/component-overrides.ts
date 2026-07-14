import type { ThemeOptions } from "@mui/material/styles";
import type { PaletteTokens } from "./palettes";

// Component style overrides — extracted from the original
// app/components/theme-provider.tsx `createTheme()` call. Only
// `MuiCssBaseline`'s body/focus-outline colors need direct palette tokens
// (they run before the theme's `palette` is available as `theme.palette`);
// every other override reads from `theme` at style-generation time, so it
// stays palette-agnostic and works unchanged across all 4 themes.
export function createComponentOverrides(tokens: PaletteTokens): ThemeOptions["components"] {
  return {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          margin: 0,
          minHeight: "100%",
          WebkitTextSizeAdjust: "revert",
          WebkitTapHighlightColor: "revert",
          tabSize: "revert",
        },
        body: {
          margin: 0,
          minHeight: "100%",
          lineHeight: 1,
          backgroundColor: tokens.background,
          color: tokens.text.primary,
          WebkitFontSmoothing: "antialiased",
        },
        "*, *::before, *::after": {
          boxSizing: "border-box",
          borderStyle: "revert",
        },
        "button:focus-visible": {
          outline: `2px solid ${tokens.status.blue.main} !important`,
          outlineOffset: "2px",
        },
        a: {
          textDecoration: "none",
          color: "inherit",
        },
        "ol, ul": {
          listStyle: "none",
          margin: 0,
          padding: 0,
        },
        table: {
          borderCollapse: "collapse",
          borderSpacing: 0,
        },
        "img, svg, video, canvas, audio, iframe, embed, object": {
          display: "revert",
          verticalAlign: "revert",
        },
        "img, video": {
          maxWidth: "revert",
          height: "revert",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.button,
          borderRadius: 9, // prototype --r-btn
          paddingInline: theme.spacing(2),
          paddingBlock: theme.spacing(1.25),
          textTransform: "none",
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: "none",
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
    // Shell surfaces are square in the prototype (`.topbar` has only a
    // border-bottom, `.sidebar` only a border-right). Both render as MUI
    // `Paper`, so without these overrides they'd inherit the global 14px
    // `--r-card` radius and round their edge-aligned corners.
    MuiAppBar: {
      styleOverrides: {
        root: {
          borderRadius: 0,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 999,
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          padding: 2,
          gap: 2,
        }),
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body2,
          color: theme.palette.text.secondary,
          border: 0,
          borderRadius: 999,
          padding: theme.spacing(0.75, 2),
          textTransform: "none",
          "&.Mui-selected": {
            backgroundColor: theme.palette.background.default,
            color: theme.palette.text.primary,
          },
          "&.Mui-selected:hover": {
            backgroundColor: theme.palette.background.default,
          },
        }),
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 9, // prototype --r-btn
          backgroundColor: theme.palette.background.paper,
          ...theme.typography.body1,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.divider,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.text.secondary,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.primary.main,
            borderWidth: 1,
          },
          "& input::placeholder": {
            color: theme.palette.text.secondary,
            opacity: 1,
          },
        }),
        input: ({ theme }) => ({
          padding: theme.spacing(1.5, 1.75),
        }),
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body2,
          color: theme.palette.text.secondary,
          position: "static",
          transform: "none",
          marginBottom: theme.spacing(0.75),
          "&.Mui-focused": {
            color: theme.palette.text.secondary,
          },
          "&.MuiFormLabel-filled": {
            color: theme.palette.text.secondary,
          },
          "&.MuiInputLabel-shrink": {
            transform: "none",
          },
        }),
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body2,
          marginLeft: 0,
          marginRight: 0,
          color: theme.palette.text.secondary,
        }),
      },
    },
    MuiTableCell: {
      styleOverrides: {
        // Prototype `.table td`: 13px text, 13px/12px padding, tabular figures.
        root: ({ theme }) => ({
          fontSize: 13,
          fontWeight: 400,
          lineHeight: 1.4,
          fontVariantNumeric: "tabular-nums",
          padding: "13px 12px",
          color: theme.palette.text.primary,
          borderColor: theme.palette.divider,
        }),
        // Prototype `.table th`: 11px uppercase muted, 10px/12px padding.
        head: ({ theme }) => ({
          fontSize: 11,
          fontWeight: 600,
          lineHeight: 1.4,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          padding: "10px 12px",
          color: theme.palette.text.secondary,
        }),
        body: ({ theme }) => ({
          fontSize: 13,
          color: theme.palette.text.primary,
        }),
        // Keep `size="small"` tables on the same prototype padding rhythm
        // instead of MUI's tighter 6/16px default.
        sizeSmall: {
          padding: "13px 12px",
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: ({ theme }) => ({
          ...theme.typography.body1,
          color: theme.palette.text.primary,
        }),
        secondary: ({ theme }) => ({
          ...theme.typography.body2,
          color: theme.palette.text.secondary,
        }),
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: ({ theme }) => ({
          backgroundColor: theme.palette.primary.main,
        }),
      },
    },
    MuiTab: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body2,
          textTransform: "none",
          minHeight: 40,
          color: theme.palette.text.secondary,
          "&.Mui-selected": {
            color: theme.palette.text.primary,
          },
        }),
      },
    },
  };
}
