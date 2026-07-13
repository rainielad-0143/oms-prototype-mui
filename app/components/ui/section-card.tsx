import { Box, Paper, Stack, Typography } from "@mui/material";
import type React from "react";

export type SectionCardProps = {
  title?: React.ReactNode;
  hint?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
};

/** Replaces prototype `.card` / `.card-title`. Server-safe (no hooks). */
export function SectionCard({ title, hint, action, children }: SectionCardProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.25,
        borderColor: "divider",
        boxShadow: "0 1px 2px rgba(20,22,40,.04), 0 4px 16px rgba(20,22,40,.05)",
      }}
    >
      {(title || action || hint) && (
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", justifyContent: "space-between", mb: 1.5 }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "baseline" }}>
            {title && (
              <Typography variant="interSemiBold" component="h3" sx={{ letterSpacing: "-0.01em" }}>
                {title}
              </Typography>
            )}
            {hint && (
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {hint}
              </Typography>
            )}
          </Stack>
          {action && <Box>{action}</Box>}
        </Stack>
      )}
      {children}
    </Paper>
  );
}

export default SectionCard;
