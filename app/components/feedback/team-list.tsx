import { Button, Stack, Typography } from "@mui/material";
import { PersonCell } from "@/app/components/ui/person-cell";
import { SectionCard } from "@/app/components/ui/section-card";
import { Tag } from "@/app/components/ui/tag";
import { Badge } from "@/app/components/ui/badge";
import type { TeamEvaluation } from "@/lib/types";

export type TeamListProps = {
  team: TeamEvaluation[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

/** Port of prototype `statusBadgeFor` — status badge for a `TeamEvaluation`. */
function StatusBadge({ member }: { member: TeamEvaluation }) {
  if (member.status === "finalized") {
    return <Badge tone="green" label={`Finalized ${member.score}`} />;
  }
  if (member.status === "in-progress") {
    return <Badge tone="amber" label="In progress" />;
  }
  return <Badge tone="gray" label="Not started" />;
}

/**
 * "Your Team" — leader's list of subjects they can give feedback to. Selected
 * row is highlighted; row click or "Give Feedback" button both select.
 * Port of prototype `teamView` rows.
 */
export function TeamList({ team, selectedIndex, onSelect }: TeamListProps) {
  if (team.length === 0) {
    return (
      <SectionCard title="Your Team">
        <Typography sx={{ color: "text.secondary", textAlign: "center", py: 3 }}>
          No team members to give feedback to.
        </Typography>
      </SectionCard>
    );
  }

  return (
    <SectionCard title="Your Team">
      <Stack>
        {team.map((member, i) => {
          const selected = i === selectedIndex;
          return (
            <Stack
              key={member.name}
              direction="row"
              spacing={1.25}
              onClick={() => onSelect(i)}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                py: 1.375,
                px: 1,
                mx: -1,
                borderRadius: 1,
                cursor: "pointer",
                borderBottom: i < team.length - 1 ? "1px solid" : "none",
                borderColor: "divider",
                bgcolor: selected ? "brand.accentSoft" : "transparent",
                "&:hover": { bgcolor: selected ? "brand.accentSoft" : "action.hover" },
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <PersonCell name={member.name} sub={member.role} />
                {member.peerLeader && <Tag>Leader</Tag>}
              </Stack>
              <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", flexShrink: 0 }}>
                <StatusBadge member={member} />
                <Button
                  size="small"
                  variant="outlined"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(i);
                  }}
                >
                  Give Feedback
                </Button>
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </SectionCard>
  );
}

export default TeamList;
