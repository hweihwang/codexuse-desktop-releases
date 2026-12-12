# Changelog

## 8.1.2

Fixes for CodexUse 8.1 on Apple Silicon Mac: updates that recover from a failed download, a **Check for updates** button that always checks, and a quieter Keep Awake.

### What's fixed

- **Updates after a failed download**: from this version on, when an update download fails, **Install update** downloads it again instead of doing nothing.
- **Check for updates** (Settings → Updates and the menu bar icon) now always checks; before, a click within 2 minutes of the last check did nothing.
- **Keep Awake** asks a Mac to stop only when Keep Awake had kept it awake, so after you turn it off it no longer starts its helper process at every launch and after every reconnect.
- **Quitting** stops every process CodexUse started, including one started a moment before you quit.
- **Memory**: a plugin that reloads no longer keeps its earlier copies in memory.
- **Built-in skills**: removed a skill folder whose instructions were missing, so agents no longer see a skill they cannot load.
- The app no longer contains the folder path of the machine it was built on.

### Good to know

- On `8.1.0` and `8.1.1`, if the download of this update fails, **Install update** does nothing: click **Check for updates** again after two minutes, or wait for the automatic check.

### Platform note

- **macOS (Apple Silicon)** receives `8.1.2` (signed & notarized DMG, automatic in-app updates from every earlier version, `7.3.2` and later).
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.1.1`.

## 8.1.1

Hotfix release for CodexUse 8.1 on Apple Silicon Mac fixing post-update cache handoff and native macOS menu wiring.

### What's fixed

- **Clean in-app upgrades from `8.0.x` to `8.1.x`**: `front-door` now validates cached `desk-page.html` asset hashes against the newly installed app bundle on startup (falling back cleanly to the waiting screen when hashes differ) and clears `desk-page.html` before applying an update, preventing WKWebView from booting stale JS out of `NetworkCache` after an update.
- **Native macOS Settings & Reload**: wired `CodexUse → Settings…` (`⌘,`) to open the Settings modal directly and added `View → Reload` (`⌘R`) to the application menu.

### Platform note

- **macOS (Apple Silicon)** receives `8.1.1` (`46 MB` signed & notarized DMG, automatic in-app updates from `7.4.7`, `7.4.8`, `7.5.0`, `8.0.0`, `8.0.1`, and `8.1.0`).
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.1.0`.

## 8.1.0

Complete frontend redesign and architecture rework for CodexUse on Apple Silicon Mac: a clean bespoke Desk + docked Captain shell, live worktree worker Sessions, and a dedicated ChatGPT Account Pool for the Codex coding agent — shrinking the desktop installer from `68.5 MB` to `46 MB`.

### What's new

- **Bespoke Mac frontend (1.8 MB bundle, down from 32 MB)**: replaced all inherited plugin settings chrome with a focused three-view Mac shell — **Desk** (default home), **Sessions**, and **Pool** — plus a compact `⌘,` Settings modal and unified Light/Dark design tokens across every screen.
- **Docked split layout**: keep **Captain** permanently docked beside the Desk on wide screens (`/` to focus anywhere), swap smoothly into the decision-first Task Drawer (`Needs you`, one-way-door guardrails, 4-second undo) or Worker Session Inspector, and automatically collapse the right pane on Account Pool so it breathes centered.
- **Dedicated ChatGPT Account Pool for Codex**: built exclusively for ChatGPT accounts running under the Codex coding agent — with **Stay until limit** (default), **Most headroom**, and **Priority order** selection modes, drag-to-reorder priority, live `5H` and `7D` usage columns, `Active` account pill, one-click **Import `~/.codex`**, and optional terminal `codex` CLI routing with live `~/.codex/config.toml` preview.
- **Live Codex worker Sessions**: inspect running and recent Codex workers running in isolated git worktrees, see current tool steps, and steer or stop any session directly.
- **Leaner & synced**: synced the headless engine to latest upstream with verified Bun `1.4.5` and Electrobun `2.0.9-beta.24`, cutting the signed, notarized macOS DMG down to `46 MB`.

### Platform note

- **macOS (Apple Silicon)** receives `8.1.0` (`stable-macos-arm64-CodexUse.dmg` and signed automatic in-app updates from `7.4.7`, `7.4.8`, `7.5.0`, `8.0.0`, and `8.0.1`). Free on Apple Silicon Mac — no license gate or trial timer.
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.0.1`.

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
