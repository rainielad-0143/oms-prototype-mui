import { Box, Stack, Typography } from "@mui/material";
import type React from "react";
import { DashboardCard } from "@/lib/theme/components";

export type SectionCardProps = {
  title?: React.ReactNode;
  hint?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
};

/** Replaces prototype `.card` / `.card-title`. Server-safe (no hooks). */
export function SectionCard({
  title,
  hint,
  action,
  children,
}: SectionCardProps) {
  return (
    <DashboardCard>
      {(title || action || hint) && (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "baseline" }}>
            {title && (
              <Typography
                variant="interSemiBold"
                component="h3"
                // Prototype `.card-title` is 16px (interSemiBold is the 18px
                // section size); pin the card title to the card-title token.
                sx={{
                  fontSize: 16,
                  lineHeight: 1.25,
                  letterSpacing: "-0.01em",
                }}
              >
                {title}
              </Typography>
            )}
            {hint && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontWeight: 500 }}
              >
                {hint}
              </Typography>
            )}
          </Stack>
          {action && <Box>{action}</Box>}
        </Stack>
      )}
      {children}
    </DashboardCard>
  );
}

export default SectionCard;
