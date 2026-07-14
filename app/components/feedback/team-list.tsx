import { Button, Stack, Typography } from "@mui/material";
import { PersonCell } from "@/app/components/ui/person-cell";
import { SectionCard } from "@/app/components/ui/section-card";
import { Tag } from "@/app/components/ui/tag";
import { Badge } from "@/app/components/ui/badge";
import type { TeamMember } from "@/lib/types";

export type MemberEvalCount = { evaluated: number; total: number };

export type TeamListProps = {
  team: TeamMember[];
  /** Current-period evaluated/total objective counts, keyed by member name. */
  counts: Record<string, MemberEvalCount>;
  selectedIndex: number;
  onSelect: (index: number) => void;
};

/** Port of prototype `statusBadgeFor` — evaluated-count badge for a member. */
function StatusBadge({ count }: { count: MemberEvalCount | undefined }) {
  if (!count || count.total === 0) {
    return <Badge tone="gray" label="No objectives" />;
  }
  if (count.evaluated === count.total) {
    return <Badge tone="green" label="Complete" />;
  }
  if (count.evaluated > 0) {
    return <Badge tone="amber" label={`${count.evaluated}/${count.total} evaluated`} />;
  }
  return <Badge tone="gray" label="Not started" />;
}

/**
 * "Your Team" — leader's list of subjects they can give feedback to. Selected
 * row is highlighted; row click or "Give Feedback" button both select.
 * Port of prototype `teamView` rows.
 */
export function TeamList({ team, counts, selectedIndex, onSelect }: TeamListProps) {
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
                borderRadius: "10px",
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
                <StatusBadge count={counts[member.name]} />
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
