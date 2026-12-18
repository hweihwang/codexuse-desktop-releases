<p align="center">
  <img src=".github/assets/banner.png" width="880" alt="CodexUse 8 — Your Codex software factory on Mac. Every ChatGPT account, one pool.">
</p>

<h1 align="center">CodexUse</h1>

<p align="center">
  <strong>Your Codex software factory on Mac. Every ChatGPT account, one pool.</strong><br>
  Free Apple Silicon Mac app built around a decision-first Desk with docked Captain, parallel Codex worker Sessions in isolated git worktrees, and a local ChatGPT Account Pool for the Codex coding agent.
</p>

<p align="center">
  <a href="https://github.com/hweihwang/codexuse-desktop-releases/releases/latest/download/stable-macos-arm64-CodexUse.dmg"><strong>Download for Apple Silicon Mac (Free)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://codexuse.com/">Website</a>
  &nbsp;·&nbsp;
  <a href="https://codexuse.com/docs/getting-started/">Docs</a>
  &nbsp;·&nbsp;
  <a href="https://codexuse.com/releases/">Release notes</a>
</p>

## Desk & docked Captain

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/desk-dark.png">
  <img src=".github/assets/desk-light.png" width="880" alt="CodexUse 8 Desk showing tasks grouped by Needs you, Tracking, Waiting on others, and Later beside the docked Captain chat.">
</picture>

- **Run the factory, decide only what matters:** reversible work ships autonomously in *Tracking*, *Waiting on others*, or *Later*, while judgment calls and one-way doors (push, deploy, external replies) rise to **Needs you**.
- **One-click decisions with 4-second undo:** each card highlights the recommended choice and gives you four seconds to undo before Captain dispatches it.
- **Docked Captain + instant search:** press `/` anywhere to start a feature, bug fix, audit, or cleanup mission, or press `f` / `⌘K` to filter the board instantly.

## Live Codex worker Sessions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/sessions-dark.png">
  <img src=".github/assets/sessions-light.png" width="880" alt="CodexUse 8 Sessions view showing running and recent Codex workers beside the live worker session inspector.">
</picture>

- **Isolated git worktrees:** parallel Codex workers run on separate branches without colliding on your active checkout.
- **Direct steering & thread import:** inspect live tool progress, edited files, and full output, steer/stop any session from the right inspector, or click **Import threads** to bring over conversations from CodexUse 7 and `~/.codex` read-only.

## ChatGPT Account Pool for Codex

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/pool-dark.png">
  <img src=".github/assets/pool-light.png" width="880" alt="CodexUse 8 Account Pool showing Stay until limit selection, four ChatGPT Pro accounts with 5H and 7D usage, and Active indicator.">
</picture>

- **Three selection modes:** choose **Stay until limit** (default), **Most headroom**, or **Priority order**. Ongoing conversations stay pinned to their account until OpenAI refuses it.
- **Live 5H and 7D headroom:** see every account's status, Active pill, reset timestamp, and tabular 5H/7D usage. Drag rows to reorder priority or click **Import ~/.codex** to bring in an existing login.
- **Optional terminal routing:** under **Pool → Advanced**, route plain `codex` in Terminal through the same local Mac pool with a live preview of `~/.codex/config.toml`.
- **100% local and honest:** runs strictly on your Mac across ChatGPT accounts you already own. No OpenAI API key required, no tokens leave your machine, and OpenAI's plan limits and terms still apply to every account.

## Download and install

| Platform | Release | Notes |
| --- | --- | --- |
| **macOS 13+ (Apple Silicon)** | **CodexUse 8 (Free)** | Full Desk, docked Captain, parallel worktree Sessions, Account Pool, built-in `codexuse` CLI, signed auto-updates (with binary patches). |
| **macOS (Intel)** | Not supported | CodexUse 8 requires Apple Silicon (M1 or newer). |
| **Windows 11 x64 / Ubuntu 24.04** | Legacy `7.3.2` | Stays on `7.3.2` until 8.x builds ship for those platforms. |

```bash
brew install --cask hweihwang/codexuse/codexuse
```

Or download [`stable-macos-arm64-CodexUse.dmg`](https://github.com/hweihwang/codexuse-desktop-releases/releases/latest/download/stable-macos-arm64-CodexUse.dmg), open the disk image, and drag **CodexUse.app** into Applications.

Install the built-in `codexuse` CLI from **Settings (⌘,) → General** (`codexuse status --json`, `codexuse pool status`, `codexuse thread list`, `codexuse guide`).

## Pricing

CodexUse 8 is **free on Apple Silicon Mac** — no trial countdown, no subscription, and no license gate. Existing CodexUse 7 Pro licenses carry over automatically read-only and remain recognized in Settings.

## Links

[Website](https://codexuse.com/) · [Getting started](https://codexuse.com/docs/getting-started/) · [Account Pool docs](https://codexuse.com/docs/accounts-pool/) · [CLI reference](https://codexuse.com/docs/cli/) · [Platform support](https://codexuse.com/docs/desktop/) · [Release notes](https://codexuse.com/releases/) · [Report an issue](https://github.com/hweihwang/codexuse-desktop-releases/issues)

*Independent project. Not affiliated with OpenAI.*
