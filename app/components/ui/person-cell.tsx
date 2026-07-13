import { Avatar, Stack, Typography } from "@mui/material";
import { avatarColor, initials as computeInitials } from "@/lib/format";

export type PersonCellSize = "sm" | "md" | "lg";

export type PersonCellProps = {
  name: string;
  sub?: string;
  size?: PersonCellSize;
};

const SIZE_PX: Record<PersonCellSize, number> = { sm: 24, md: 26, lg: 40 };
const FONT_PX: Record<PersonCellSize, number> = { sm: 9, md: 10, lg: 13 };

/** Replaces prototype `UI.who` / `UI.avatar`. Server-safe (no hooks). */
export function PersonCell({ name, sub, size = "md" }: PersonCellProps) {
  const initialsText = computeInitials(name);
  const dimension = SIZE_PX[size];

  return (
    <Stack direction="row" spacing={1.125} sx={{ alignItems: "center" }}>
      <Avatar
        sx={{
          width: dimension,
          height: dimension,
          fontSize: FONT_PX[size],
          fontWeight: 700,
          bgcolor: avatarColor(initialsText || name),
        }}
      >
        {initialsText}
      </Avatar>
      <Stack spacing={0}>
        <Typography variant="body1" sx={{ fontWeight: 600, lineHeight: 1.4 }}>
          {name}
        </Typography>
        {sub && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ textTransform: "none", fontWeight: 400, letterSpacing: 0 }}
          >
            {sub}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

export default PersonCell;
