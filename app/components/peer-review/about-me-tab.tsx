"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { Stars } from "@/app/components/ui/stars";
import { ReviewDoneCard } from "@/app/components/peer-review/review-done-card";
import type { PeerReview } from "@/lib/types";

export type AboutMeTabProps = {
  reviews: PeerReview[];
  currentUserName: string;
};

/** "About Me" — completed feedback about the current user. Port of prototype `aboutMeTab`. */
export function AboutMeTab({ reviews, currentUserName }: AboutMeTabProps) {
  const about = reviews.filter((r) => r.subject === currentUserName && r.status === "completed");
  const avg = about.length ? about.reduce((sum, r) => sum + (r.rating ?? 0), 0) / about.length : 0;

  return (
    <Stack spacing={2}>
      <Stack spacing={0.25}>
        <Typography variant="interSemiBold" component="h3">
          About Me
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Feedback peers shared about you
        </Typography>
      </Stack>

      {about.length > 0 && (
        <SectionCard>
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Stack spacing={0.25}>
              <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ letterSpacing: "0.04em" }}>
                Average peer rating
              </Typography>
              <Typography component="div" sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>
                {avg.toFixed(1)}{" "}
                <Box component="span" sx={{ fontSize: 14, fontWeight: 500, color: "text.secondary" }}>
                  / 5
                </Box>
              </Typography>
            </Stack>
            <Stars value={Math.round(avg)} />
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {about.length} completed peer review{about.length === 1 ? "" : "s"}
          </Typography>
        </SectionCard>
      )}

      <Stack spacing={1.5}>
        {about.length === 0 ? (
          <SectionCard>
            <Typography color="text.secondary" sx={{ textAlign: "center", py: 3 }}>
              No completed peer reviews about you yet.
            </Typography>
          </SectionCard>
        ) : (
          about.map((r) => <ReviewDoneCard key={r.id} review={r} showReviewer />)
        )}
      </Stack>
    </Stack>
  );
}

export default AboutMeTab;
