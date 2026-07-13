"use client";

import { Avatar, Stack, Typography } from "@mui/material";
import { avatarColor } from "@/lib/format";
import { useCurrentUser } from "@/lib/hooks/use-current-user";

/** Replaces prototype `#user-chip` (`.avatar` + `.user-name`). */
export function UserChip() {
  const user = useCurrentUser();

  return (
    <Stack direction="row" spacing={1.125} sx={{ alignItems: "center" }}>
      <Avatar
        sx={{
          width: 32,
          height: 32,
          fontSize: 12,
          fontWeight: 700,
          bgcolor: avatarColor(user.initials),
        }}
      >
        {user.initials}
      </Avatar>
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 13,
          // Prototype keeps the avatar visible on small screens but hides the name.
          display: { xs: "none", sm: "block" },
        }}
      >
        {user.name}
      </Typography>
    </Stack>
  );
}

export default UserChip;
