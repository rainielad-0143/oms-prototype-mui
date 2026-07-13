"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React, { useCallback, useState } from "react";

export type AppDialogProps = {
  open: boolean;
  title: React.ReactNode;
  onClose: () => void;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

/** Replaces prototype `.modal` / `Modal`. */
export function AppDialog({ open, title, onClose, actions, children }: AppDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ p: 0 }}>
        <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between", p: 3, pb: 2 }}>
          <Typography variant="interSemiBold" component="h3">
            {title}
          </Typography>
          <IconButton size="small" onClick={onClose} aria-label="Close dialog">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent sx={{ px: 3 }}>{children}</DialogContent>
      {actions && <DialogActions sx={{ px: 3, pb: 3 }}>{actions}</DialogActions>}
    </Dialog>
  );
}

export type UseToastResult = {
  showToast: (message: string) => void;
  toastElement: React.ReactNode;
};

/**
 * Simple dialog-based confirm, replacing the prototype's `toast` markup.
 * Renders a single-message AppDialog with an "OK" acknowledgement action.
 */
export function useToast(): UseToastResult {
  const [message, setMessage] = useState<string | null>(null);

  const showToast = useCallback((next: string) => {
    setMessage(next);
  }, []);

  const close = useCallback(() => setMessage(null), []);

  const toastElement = (
    <AppDialog
      open={message !== null}
      title="Notice"
      onClose={close}
      actions={
        <Button variant="contained" onClick={close}>
          OK
        </Button>
      }
    >
      <Typography>{message}</Typography>
    </AppDialog>
  );

  return { showToast, toastElement };
}

export default AppDialog;
