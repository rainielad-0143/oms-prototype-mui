"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Badge } from "@/app/components/ui/badge";
import { Tag } from "@/app/components/ui/tag";
import { DashboardCard, EmptyStateText, SectionHeading } from "@/lib/theme/components";
import type { Connector } from "@/lib/types";

export type ConnectorsTabProps = {
  connectors: Connector[];
  onAdd: () => void;
  onConfigure: (id: string) => void;
  onToggle: (id: string) => void;
};

/**
 * MCP connectors card grid — third-party apps (GitHub · Backlog · Slack +
 * custom) OMS pulls evidence from. Port of prototype `AdminConnectors.render`.
 */
export function ConnectorsTab({ connectors, onAdd, onConfigure, onToggle }: ConnectorsTabProps) {
  const connectedCount = connectors.filter((c) => c.status === "connected").length;

  return (
    <Stack spacing={1.5}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Connectors</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            {connectors.length} MCP connector{connectors.length === 1 ? "" : "s"} · {connectedCount} connected
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onAdd}>
          + Add connector
        </Button>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
        Model Context Protocol (MCP) connectors link third-party apps so OMS can pull evidence and activity
        automatically.
      </Typography>

      {connectors.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 1.5,
          }}
        >
          {connectors.map((c) => {
            const connected = c.status === "connected";
            return (
              <DashboardCard key={c.id}>
                <Stack spacing={1}>
                  <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
                    <Stack spacing={0.25}>
                      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", flexWrap: "wrap", rowGap: 0.5 }}>
                        <Typography sx={{ fontWeight: 700 }}>{c.name}</Typography>
                        <Tag>{c.category}</Tag>
                      </Stack>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontFamily: "monospace", wordBreak: "break-all" }}
                      >
                        {c.mcpUrl}
                      </Typography>
                    </Stack>
                    <Badge tone={connected ? "green" : "gray"} label={connected ? "Connected" : "Disconnected"} />
                  </Stack>

                  {c.tools.length ? (
                    <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap", rowGap: 0.5 }}>
                      {c.tools.map((tool) => (
                        <Tag key={tool}>{tool}</Tag>
                      ))}
                    </Stack>
                  ) : (
                    <Typography variant="caption" color="text.secondary">
                      no tools
                    </Typography>
                  )}

                  <Typography variant="caption" color="text.secondary">
                    {connected ? `Synced ${c.lastSync}` : "Not connected"}
                  </Typography>

                  <Stack direction="row" spacing={1}>
                    <Button size="small" onClick={() => onConfigure(c.id)}>
                      Configure
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color={connected ? "error" : "primary"}
                      onClick={() => onToggle(c.id)}
                    >
                      {connected ? "Disconnect" : "Connect"}
                    </Button>
                  </Stack>
                </Stack>
              </DashboardCard>
            );
          })}
        </Box>
      ) : (
        <DashboardCard>
          <EmptyStateText>No connectors yet — add one to link a third-party app.</EmptyStateText>
        </DashboardCard>
      )}
    </Stack>
  );
}

export default ConnectorsTab;
