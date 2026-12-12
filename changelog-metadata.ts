type ReleaseMeta = {
  date: string;
  headline: string;
};

export const RELEASE_META: Record<string, ReleaseMeta> = {
  "8.0.1": {
    date: "December 12, 2026",
    headline: "Latest core, MCP connections, faster desk, and smarter captain",
  },
  "8.0.0": {
    date: "December 8, 2026",
    headline: "A desk for your Codex work",
  },
};
