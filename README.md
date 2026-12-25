<p align="center">
  <img src=".github/assets/banner.png" width="880" alt="CodexUse 8: Your Codex software factory on Mac. Every ChatGPT account, one pool.">
</p>

<h1 align="center">CodexUse</h1>

<p align="center">
  <strong>Your Codex software factory on Mac. Every ChatGPT account, one pool.</strong><br>
  Free Apple Silicon Mac app with Desk and Captain, parallel Codex sessions in isolated git worktrees, and one local pool for the ChatGPT accounts you already have.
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

## Desk & Captain

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/desk-dark.png">
  <img src=".github/assets/desk-light.png" width="880" alt="CodexUse Desk with the task list on the left and a question from Captain with its answer buttons on the right.">
</picture>

- **One list, one page:** a resizable list on the left (*New replies*, *Needs you*, *Running now*, *Up next*, *Later*, *Just done*) and one full page on the right for whichever question, task, session, or Captain chat you open.
- **Questions with 4-second undo:** work that can be undone runs without asking; pushes, deploys, and messages to other people wait under **Needs you**. Click an answer button (undoable for four seconds) and the next question opens by itself.
- **Give work in one place:** type what you need in the box at the bottom of the list and pick a project folder beside it. Captain is one chat, opened from the top bar.

## Sessions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/sessions-dark.png">
  <img src=".github/assets/sessions-light.png" width="880" alt="CodexUse Sessions tab with running and recent sessions on the left and the open session chat on the right.">
</picture>

- **Isolated git worktrees:** parallel Codex sessions run on separate branches without colliding on your active checkout.
- **Chat directly while Codex runs:** running and recent sessions sit on the left and the open session opens as a chat on the right. Messages reach Codex mid-run, Stop is in the same box, model, reasoning, and speed are set per chat, and `/`, `$`, and `@` pull up commands, skills, and files.
- **Import past chats:** click **Import threads** to bring over chats from CodexUse 7 and `~/.codex` read-only.

## ChatGPT Account Pool for Codex

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/pool-dark.png">
  <img src=".github/assets/pool-light.png" width="880" alt="CodexUse Pool tab showing four ChatGPT accounts with 5H and 7D usage, one marked Used next.">
</picture>

- **Your accounts at the top:** see every account's status, **Used next** mark (showing which account new chats run on), reset time, and 5H/7D usage. Drag rows to reorder priority or click **Import ~/.codex** to bring in an existing login.
- **How accounts are chosen:** pick **Stay until limit** (default), **Most headroom**, or **Priority order** below the list. Ongoing conversations stay pinned to their account until OpenAI refuses it.
- **Optional terminal routing:** under **Pool → Advanced**, route plain `codex` in Terminal through the same local Mac pool with a live preview of `~/.codex/config.toml`.
- **100% local and honest:** runs strictly on your Mac across ChatGPT accounts you already own. No OpenAI API key required, no tokens leave your machine, and OpenAI's plan limits and terms still apply to every account.

## Download and install

| Platform | Release | Notes |
| --- | --- | --- |
| **macOS 13+ (Apple Silicon)** | **CodexUse 8 (Free)** | Desk, Captain, parallel worktree Sessions, Account Pool, built-in `codexuse` CLI, and signed automatic updates. |
| **macOS (Intel)** | Not supported | CodexUse 8 requires Apple Silicon (M1 or newer). |
| **Windows 11 x64 / Ubuntu 24.04** | Legacy `7.3.2` | Stays on `7.3.2` until 8.x builds ship for those platforms. |

```bash
brew install --cask hweihwang/codexuse/codexuse
```

Or download [`stable-macos-arm64-CodexUse.dmg`](https://github.com/hweihwang/codexuse-desktop-releases/releases/latest/download/stable-macos-arm64-CodexUse.dmg), open the disk image, and drag **CodexUse.app** into Applications.

Once you open CodexUse, the built-in `codexuse` command is written to `~/.codexuse/bin/codexuse` (`codexuse status --json`, `codexuse pool status`, `codexuse thread list`, `codexuse guide`).

## Pricing

CodexUse 8 is **free on Apple Silicon Mac**, with no trial countdown, no subscription, and no license gate. Existing CodexUse 7 Pro licenses carry over automatically read-only and remain recognized in Settings.

## Links

[Website](https://codexuse.com/) · [Getting started](https://codexuse.com/docs/getting-started/) · [Account Pool docs](https://codexuse.com/docs/accounts-pool/) · [CLI reference](https://codexuse.com/docs/cli/) · [Platform support](https://codexuse.com/docs/desktop/) · [Release notes](https://codexuse.com/releases/) · [Report an issue](https://github.com/hweihwang/codexuse-desktop-releases/issues)

*Independent project. Not affiliated with OpenAI.*
