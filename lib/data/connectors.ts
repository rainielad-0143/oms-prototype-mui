import type { Connector } from "@/lib/types";

// MCP (Model Context Protocol) connectors — link third-party apps so OMS can
// pull evidence/activity automatically (the same sources objective evidence is
// auto-collected from). Managed in Admin / OMS (leader-only) in a later phase.
// Typed port of the prototype's CONNECTORS.
export const CONNECTORS: Connector[] = [
  { id: "github", name: "GitHub", category: "Code", status: "connected", mcpUrl: "mcp://github.mcp.oms.local", token: "ghp_****************", tools: ["pull_requests", "commits", "reviews"], lastSync: "just now" },
  { id: "backlog", name: "Backlog", category: "Project", status: "connected", mcpUrl: "mcp://backlog.mcp.oms.local", token: "bl_*****************", tools: ["issues", "tasks", "milestones"], lastSync: "2h ago" },
  { id: "slack", name: "Slack", category: "Comms", status: "connected", mcpUrl: "mcp://slack.mcp.oms.local", token: "xoxb-************", tools: ["messages", "channels", "mentions"], lastSync: "15m ago" },
];
