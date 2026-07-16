"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { Connector } from "@/lib/types";

export type ConnectorDialogInput = {
  name: string;
  category: string;
  mcpUrl: string;
  token: string;
  tools: string[];
  enabled: boolean;
};

export type ConnectorDialogProps = {
  open: boolean;
  /** Existing connector to configure, or null when adding a new one. */
  connector: Connector | null;
  onClose: () => void;
  onSave: (input: ConnectorDialogInput) => void;
};

/**
 * Add/configure an MCP connector — name (locked on edit), category, MCP URL,
 * auth token, tools (comma-separated), enable toggle. Port of prototype
 * `admin-connectors.js`'s `openConfig`. The parent must render this with a
 * `key` that changes on every open (e.g. `key={connector?.id ?? \`new-${seq}\`}`)
 * so the form re-seeds fresh state per open, instead of syncing local state
 * from props via an effect.
 */
export function ConnectorDialog({ open, connector, onClose, onSave }: ConnectorDialogProps) {
  const [name, setName] = useState(connector?.name ?? "");
  const [category, setCategory] = useState(connector?.category ?? "Custom");
  const [mcpUrl, setMcpUrl] = useState(connector?.mcpUrl ?? "");
  const [token, setToken] = useState(connector?.token ?? "");
  const [tools, setTools] = useState(connector?.tools.join(", ") ?? "");
  const [enabled, setEnabled] = useState(connector?.status === "connected");
  const [error, setError] = useState("");

  const handleSave = () => {
    const trimmedName = name.trim();
    const trimmedUrl = mcpUrl.trim();
    if (!trimmedName) {
      setError("Give the connector a name.");
      return;
    }
    if (!trimmedUrl) {
      setError("Enter the MCP server URL.");
      return;
    }
    onSave({
      name: trimmedName,
      category: category.trim() || "Custom",
      mcpUrl: trimmedUrl,
      token,
      tools: tools.split(",").map((t) => t.trim()).filter(Boolean),
      enabled,
    });
    onClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={connector ? "Configure connector" : "Add connector"}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {connector ? "Save" : "Add"}
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Name"
              placeholder="e.g. GitHub"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={Boolean(connector)}
              error={Boolean(error)}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Category"
              placeholder="Code / Project / Comms"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              fullWidth
            />
          </Grid>
        </Grid>
        <TextField
          label="MCP server URL"
          placeholder="mcp://host"
          value={mcpUrl}
          onChange={(e) => setMcpUrl(e.target.value)}
          fullWidth
        />
        <TextField
          label="Auth token"
          type="password"
          placeholder="••••••••"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          autoComplete="off"
          fullWidth
        />
        <TextField
          label="Tools / scopes"
          helperText="comma-separated"
          placeholder="issues, tasks"
          value={tools}
          onChange={(e) => setTools(e.target.value)}
          fullWidth
        />
        <FormControlLabel
          control={<Checkbox checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />}
          label="Enable (connect) this connector"
        />
        {error && (
          <Typography variant="body2" color="error">
            {error}
          </Typography>
        )}
      </Stack>
    </AppDialog>
  );
}

export default ConnectorDialog;
