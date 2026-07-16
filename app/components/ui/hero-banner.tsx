import { Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { CARD_SHADOW } from "@/lib/theme/shadows";

export type HeroBannerProps = {
  name: string;
  subtitle: string;
  ctaHref: string;
  ctaLabel?: string;
};

/** Replaces prototype `UI.heroBanner` / `.hero`. Server-safe (no hooks). */
export function HeroBanner({ name, subtitle, ctaHref, ctaLabel = "View Objectives →" }: HeroBannerProps) {
  const firstName = name.trim().split(/\s+/)[0] ?? name;

  return (
    <Stack
      direction="row"
      spacing={2.5}
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: (theme) => theme.palette.brand.forest,
        color: (theme) => theme.palette.brand.white,
        borderRadius: "14px",
        px: 3.5,
        py: 3.25,
        mb: 2,
        overflow: "hidden",
        boxShadow: CARD_SHADOW,
      }}
    >
      <Box>
        <Typography variant="interExtraBold" component="h2" sx={{ mb: 1, color: "inherit" }}>
          Good Afternoon, {firstName} ☀️
        </Typography>
        <Typography sx={{ mb: 2, color: "rgba(255,255,255,.82)", maxWidth: 520 }}>
          {subtitle}
        </Typography>
        <Button
          component={Link}
          href={ctaHref}
          variant="contained"
          color="primary"
          sx={{ "&:hover": { filter: "brightness(1.04)" } }}
        >
          {ctaLabel}
        </Button>
      </Box>
      <Typography component="span" sx={{ fontSize: 60, lineHeight: 1, opacity: 0.95, display: { xs: "none", sm: "block" } }}>
        📈
      </Typography>
    </Stack>
  );
}

export default HeroBanner;
