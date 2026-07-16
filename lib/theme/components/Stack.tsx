import Stack, { type StackProps } from "@mui/material/Stack";

/**
 * Reusable `Stack` layouts for the design system.
 *
 * File is named after the underlying MUI primitive (`Stack`); each export is
 * named after its role in the UI. Presentation only — no business logic.
 */

/**
 * The vertical rhythm for a page's top-level content column — the
 * `<Stack spacing={2}>` that wraps each dashboard page's sections. Centralizes
 * the page-level spacing so it stays consistent across every route. `spacing`
 * (and any other Stack prop) can still be overridden per page — e.g. the
 * Objectives page runs a slightly airier `spacing={2.5}`.
 *
 * Implemented as a preset wrapper rather than `styled()` because it adds no CSS
 * of its own — `spacing` is resolved by `Stack` at render time, and React 19
 * ignores `defaultProps` on function components.
 */
export function PageStack(props: StackProps) {
  return <Stack spacing={2} {...props} />;
}
