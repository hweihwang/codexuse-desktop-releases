# Changelog

## 8.0.0

CodexUse 8 is a full rebuild of CodexUse for Apple Silicon Macs: a lightweight desk built around tasks on a board, a captain that helps plan them, and Codex threads that carry out the work.

### What's new

- Rebuilt from the ground up as a task-focused desk for Codex, with Account Pool support for multiple ChatGPT accounts and third-party providers.
- Free for everyone in 8.0: no license check or paywall. Existing 7.x Pro licenses still carry over and show in Settings.
- Smooth upgrade from 7.x: on first launch, CodexUse 8 reads your 7.x settings (read-only) and brings over your signed-in ChatGPT accounts, switching order, and Pro license.
- For ChatGPT accounts carried over from 7.x or imported with `codexuse pool account import --codex-home`, keeps your terminal Codex sign-in (auth.json in CODEX_HOME or ~/.codex) updated when it renews the sign-in of the same account; accounts added with Sign in to ChatGPT leave it alone.
- Installs the codexuse command from Settings -> General -> Command line.

### Good to know before upgrading

- macOS (Apple Silicon) only: Windows and Linux stay on 7.3.2 for now.
- Computer Use removed: CodexUse 8 no longer includes Computer Use (codexuse-cua). Existing Claude Code hooks become no-ops, and MCP entries for codexuse-cua should be removed from your agent config.
