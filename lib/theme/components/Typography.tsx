import { styled } from "@mui/material/styles";
import Typography, { type TypographyProps } from "@mui/material/Typography";

/**
 * Reusable styled `Typography` roles for the design system.
 *
 * File is named after the underlying MUI primitive (`Typography`); each export
 * is named after its role in the UI. Presentation only — no business logic.
 */

/**
 * A section-level heading (the "Organization Objectives" / "Personal
 * Objectives" style headings that group content on a page). Presets the type
 * role to the `interSemiBold` (18px) variant and the semantic element to
 * `<h2>`, so heading intent is declared once instead of repeated as a prop
 * pair. Any prop (including `variant`/`component`) can still be overridden.
 *
 * Implemented as a preset wrapper rather than `styled()` because it adds no CSS
 * of its own — it only presets props, and React 19 ignores `defaultProps` on
 * function components.
 */
export function SectionHeading(props: TypographyProps) {
  return <Typography variant="interSemiBold" component="h2" {...props} />;
}

/**
 * Centered, muted text for empty/placeholder states inside a card
 * ("No personal objectives yet"). Defaults to the common `py: 3` vertical
 * rhythm; sites needing a different inset override `py` locally via `sx`.
 */
export const EmptyStateText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textAlign: "center",
  paddingBlock: theme.spacing(3),
}));
