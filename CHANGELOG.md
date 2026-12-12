# Changelog

## 8.0.1

Catch-up release bringing CodexUse 8 onto the latest upstream core, bundled MCP connections, a faster decision-first Desk, smarter Captain queue handling, and Electrobun 2.0.9-beta.24.

### What's new

- **MCP connections (`mcp-gateway`)**: bundled next-generation MCP gateway (under Settings -> Experiments -> MCP connections) with OAuth, stdio/HTTP transports, and per-project scoping.
- **Faster Desk & Decision-first task panel**: replaced per-row comment RPC fan-out with a single batched `getBoardSnapshot` call, upgraded the task panel with rich Markdown bodies, link cards, recommended choice highlighting, elaboration prefill, stage chips, and collapsible earlier notes.
- **Smarter Captain & Account Pool**: user messages and chat relays jump ahead of worker reports in busy queues, finished automation runs auto-archive cleanly, Captain notes use event-driven updates instead of fake-clock schedules, and OpenAI 429/rate-limit handling avoids retry bursts while preserving reset windows.
- **Runtime & desktop updates**: synced core engine across 441 upstream commits (migrations 0002–0009, device access, improved worktree/git file previews), upgraded Electrobun to `2.0.9-beta.24`, and pinned verified Bun `1.4.5` checksums across all desktop targets.

## 8.0.0

CodexUse 8 is a full rebuild of CodexUse for Apple Silicon Macs: a lightweight desk built around tasks on a board, a captain that helps plan them, and Codex threads that carry out the work.

### What's new

- Rebuilt from the ground up as a task-focused desk for Codex, with Account Pool support for multiple ChatGPT accounts and third-party providers.
- Free for everyone in 8.0: no license check or paywall. Existing 7.x Pro licenses still carry over and show in Settings.
- Smooth upgrade from 7.x: on first launch, CodexUse 8 reads your 7.x settings (read-only) and brings over your signed-in ChatGPT accounts, switching order, and Pro license.
- Keeps your terminal Codex sign-in (auth.json in CODEX_HOME or ~/.codex) updated when renewing sign-ins for the same account, and installs the codexuse command from Settings -> Command line.

### Good to know before upgrading

- macOS (Apple Silicon) only: Windows and Linux stay on 7.3.2 for now.
- Computer Use removed: CodexUse 8 no longer includes Computer Use (codexuse-cua). Existing Claude Code hooks become no-ops, and MCP entries for codexuse-cua should be removed from your agent config.
