<p align="center">
  <img src=".github/assets/banner.png" width="880" alt="CodexUse 8.1 — Your Codex desk on Mac. Every ChatGPT account, one pool.">
</p>

<h1 align="center">CodexUse</h1>

<p align="center">
  <strong>Your Codex desk on Mac. Every ChatGPT account, one pool.</strong><br>
  Free Apple Silicon Mac app built around a decision-first Desk with docked Captain, live Codex worker Sessions in isolated git worktrees, and a local ChatGPT Account Pool for the Codex coding agent.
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
  <img src=".github/assets/desk-light.png" width="880" alt="CodexUse 8.1 Desk showing tasks grouped by Needs you, Tracking, Waiting on others, and Later beside the docked Captain chat.">
</picture>

- **Only what needs your decision:** tasks stay calmly in *Tracking*, *Waiting on others*, or *Later* until a judgment call or one-way door (push, deploy, reply) rises to **Needs you**.
- **One-click decisions with 4-second undo:** each card highlights the recommended choice and gives you four seconds to undo before Captain dispatches it.
- **Captain always docked:** press `/` anywhere to ask for a brief, queue work, or split a task into parallel Codex workers running in isolated git worktrees.

## Live Codex worker Sessions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/sessions-dark.png">
  <img src=".github/assets/sessions-light.png" width="880" alt="CodexUse 8.1 Sessions view showing running and recent Codex workers beside the live worker session inspector.">
</picture>

- **Isolated git worktrees:** parallel Codex workers run on separate branches without colliding on your active checkout.
- **Direct steering:** inspect live tool progress, edited files, and full output, or steer/stop any session from the right inspector.

## ChatGPT Account Pool for Codex

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/pool-dark.png">
  <img src=".github/assets/pool-light.png" width="880" alt="CodexUse 8.1 Account Pool showing Stay until limit selection, four ChatGPT Pro accounts with 5H and 7D usage, and Active indicator.">
</picture>

- **Three selection modes:** choose **Stay until limit** (default), **Most headroom**, or **Priority order**. Ongoing conversations stay pinned to their account until OpenAI refuses it.
- **Live 5H and 7D headroom:** see every account's status dot, Active pill, reset timestamp, and tabular 5H/7D usage. Drag rows to reorder priority or click **Import ~/.codex** to bring in an existing login.
- **Optional terminal routing:** under **Pool → Advanced**, route plain `codex` in Terminal through the same local Mac pool with a live preview of `~/.codex/config.toml`.
- **100% local and honest:** runs strictly on your Mac across ChatGPT accounts you already own. No OpenAI API key required, no tokens leave your machine, and OpenAI's plan limits and terms still apply to every account.

## Download and install

Requires **macOS 13 or later on Apple Silicon (M1 or newer)**. Intel Macs are not supported.

```bash
brew install --cask hweihwang/codexuse/codexuse
```

Or download [`stable-macos-arm64-CodexUse.dmg`](https://github.com/hweihwang/codexuse-desktop-releases/releases/latest/download/stable-macos-arm64-CodexUse.dmg), open the disk image, and drag **CodexUse.app** into Applications. The app includes signed, notarized automatic updates.

Install the built-in `codexuse` command from **Settings (⌘,) → General**. Windows 11 x64 and Ubuntu 24.04 stay on `7.3.2` until 8.x builds ship for those platforms.

## Pricing

CodexUse 8.1 is **free on Apple Silicon Mac** — no trial countdown, no subscription, and no license gate. Existing CodexUse 7 Pro licenses carry over automatically and remain recognized in Settings.

## Links

[Website](https://codexuse.com/) · [Getting started](https://codexuse.com/docs/getting-started/) · [Account Pool docs](https://codexuse.com/docs/accounts-pool/) · [Platform support](https://codexuse.com/docs/desktop/) · [Release notes](https://codexuse.com/releases/) · [Report an issue](https://github.com/hweihwang/codexuse-desktop-releases/issues)

*Independent project. Not affiliated with OpenAI.*
