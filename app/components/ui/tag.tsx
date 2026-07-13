import { Chip } from "@mui/material";
import type React from "react";

export type TagProps = {
  children: React.ReactNode;
  onClick?: () => void;
};

/** Replaces prototype `.tag`. Server-safe unless `onClick` is passed. */
export function Tag({ children, onClick }: TagProps) {
  return (
    <Chip
      label={children}
      size="small"
      variant="outlined"
      onClick={onClick}
      clickable={Boolean(onClick)}
      sx={{
        fontSize: 12,
        fontWeight: 600,
        bgcolor: "brand.surface2",
        borderColor: "divider",
        color: "text.secondary",
      }}
    />
  );
}

export default Tag;
