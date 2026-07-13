import { Box, Paper, Typography } from "@mui/material";

export type StatTileProps = {
  label: string;
  value: string | number;
  delta?: string;
  up?: boolean;
};

/** Replaces prototype `UI.statTile` / `.stat-tile`. Server-safe (no hooks). */
export function StatTile({ label, value, delta, up }: StatTileProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.25,
        borderColor: "divider",
        boxShadow: "0 1px 2px rgba(20,22,40,.04), 0 4px 16px rgba(20,22,40,.05)",
      }}
    >
      <Typography
        variant="interSemiBoldUpper"
        color="text.secondary"
        sx={{ letterSpacing: "0.04em" }}
      >
        {label}
      </Typography>
      <Typography
        component="div"
        sx={{
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.25,
          mt: 0.75,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </Typography>
      {delta && (
        <Box
          component="span"
          sx={{
            display: "inline-block",
            mt: 0.5,
            fontSize: 12,
            fontWeight: 600,
            color: up ? "success.main" : "error.main",
          }}
        >
          {up ? "▲" : "▼"} {delta}
        </Box>
      )}
    </Paper>
  );
}

export default StatTile;
