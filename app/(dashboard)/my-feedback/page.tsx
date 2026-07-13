"use client";

import { useState } from "react";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { PeriodSelector } from "@/app/components/ui/period-selector";
import { Badge } from "@/app/components/ui/badge";
import { Tag } from "@/app/components/ui/tag";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import { objectivesByOwner } from "@/lib/data/selectors";

/**
 * "My Feedback" — the feedback the signed-in user has received, per objective,
 * for whichever half-year they're browsing (read-only for both roles). Port
 * of prototype `Views["my-feedback"]` / `receivedView`.
 */
export default function MyFeedbackPage() {
  const currentUser = useCurrentUser();
  const { objectives, period, periods } = useObjectivesSession();
  const [viewedPeriod, setViewedPeriod] = useState(period);

  const mine = objectivesByOwner(objectives, currentUser.name, viewedPeriod);

  return (
    <Stack spacing={2}>
      <PeriodSelector periods={periods} current={period} value={viewedPeriod} onChange={setViewedPeriod} />

      <Stack spacing={0.25}>
        <Typography variant="interSemiBold" component="h2">
          My Feedback
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manager evaluations per objective · {viewedPeriod}
        </Typography>
      </Stack>

      {mine.length === 0 ? (
        <SectionCard>
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 3.75 }}>
            No objectives for {viewedPeriod}.
          </Typography>
        </SectionCard>
      ) : (
        <Stack spacing={1.5}>
          {mine.map((o) => {
            const evaluated = o.managerPercent != null;
            return (
              <SectionCard key={o.id}>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Typography sx={{ fontWeight: 700 }}>{o.title}</Typography>
                      <Tag>{o.category === "organization" ? "Org" : "Personal"}</Tag>
                    </Stack>
                    <Badge tone={evaluated ? "green" : "gray"} label={evaluated ? "Evaluated" : "Pending"} />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Self {o.selfPercent}%{evaluated ? ` · Manager ${o.managerPercent}%` : ""}
                  </Typography>
                  {evaluated ? (
                    <>
                      <Divider sx={{ my: 0.5 }} />
                      <Typography sx={{ fontWeight: 700 }}>Manager feedback</Typography>
                      <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                        {o.managerComment || "No comment."}
                      </Typography>
                    </>
                  ) : (
                    <Typography color="text.secondary" sx={{ textAlign: "center", py: 2.5 }}>
                      Awaiting your leader&apos;s evaluation.
                    </Typography>
                  )}
                </Stack>
              </SectionCard>
            );
          })}
        </Stack>
      )}
    </Stack>
  );
}
