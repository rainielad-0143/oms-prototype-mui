import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import { CARD_SHADOW } from "../shadows";

/**
 * Reusable styled `Paper` surfaces for the design system.
 *
 * File is named after the underlying MUI primitive (`Paper`); each export is
 * named after its role in the UI. Presentation only — no business logic.
 */

/**
 * The standard content surface used across the app (objective cards, stat
 * tiles, section panels): a 1px divider border (the prototype "outlined" card
 * look), the soft two-layer card elevation, and the standard 2.25-spacing
 * padding rhythm. Border radius comes from the global `MuiPaper` override.
 *
 * Replaces the copy-pasted `<Paper variant="outlined" sx={{ p: 2.25,
 * borderColor: "divider", boxShadow: CARD_SHADOW }}>` inline blocks. The border
 * is baked in as CSS (rather than `variant="outlined"`) so the surface needs no
 * default props — React 19 ignores `defaultProps` on function components.
 */
export const DashboardCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.25),
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: CARD_SHADOW,
}));
