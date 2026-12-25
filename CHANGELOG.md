# Changelog

## 8.5.0

CodexUse 8.5 replaces the side panel and drawer with a resizable list on the left and one full page on the right.

### What's new

- Pick model, reasoning, and speed per chat anytime. Type `/` for commands (`/plan`, `/goal`), `$` for skills, `@` for files, or add pictures.
- Messages reach Codex while it runs, with **Stop** in the same box. Tables scroll, code has a copy button, and file changes show in color.
- Questions show answer buttons and open the next one after you reply. Undo lasts four seconds; written answers can include pictures.
- Unread task updates stay in New replies, synced with your paired phone. Writing on a task goes straight to its session or Captain.
- Captain is now one chat, not two. It runs workers side by side, groups questions, and asks only before things you cannot undo.

### What's gone

- The New task form is gone. Use the box and folder picker under the list. Edit or delete tasks on their page.
- Tracking and Waiting on others are gone. Desk now uses New replies, Needs you, Running now, Up next, Later, and Just done.
- `/` no longer jumps to Captain; `f` and `Cmd K` no longer filter. With an empty text box, arrow keys move, `Cmd Return` picks the first answer, `Cmd Z` undoes, and `Escape` goes back.

### Good to know

- Your chats, tasks, accounts, settings, and edited Captain files all stay.
- From 8.4.2, updates install when you quit or in **Settings** > **Updates**.

### Platform note

CodexUse 8.5 runs on Apple Silicon Macs (macOS 13+); Windows and Linux stay on 7.3.2.

## 8.4.2

On Apple Silicon Mac, updates now install when you quit, no update button needed.

### What's new

- A downloaded update installs on CodexUse > Quit, Cmd-Q, or menu bar Quit. The app stays closed and opens updated next time.
- After a Mac restart, log-out, or Dock Quit, it installs when you reopen, taking about 2 seconds longer.
- If an update can't install, your current version keeps working and CodexUse tells you once.
- Settings > Updates says what's happening in one plain sentence, and why a download or install failed.

### What's fixed

- Reopening right after Relaunch could bring back the old version. It now waits and opens the new one; rarely, one more click.
- Updates failed after a first DMG install until you closed the "CodexUse Setup" window. Fixed.

### Good to know

This starts with the update after 8.4.2. To get 8.4.2 itself, press the update button once more.

### Platform note

macOS (Apple Silicon) gets 8.4.2. Windows and Linux stay on 7.3.2 for now.

## 8.4.1

Fixes **Import threads** on Apple Silicon Mac: reads old Codex chat files directly across every format Codex has used, keeps going when one chat fails, and leaves your original files untouched.

### What's fixed

- **Reads old chats directly**: **Import threads** reads old chat files straight from all CodexUse 7 account folders and `~/.codex`, in every format Codex has used. Tested with chats written by 12 Codex versions.
- **Damaged or missing parts no longer block the chat**: if part of a chat is gone or damaged, the rest still comes in with a notice in the chat.
- **Per-chat results**: each chat shows its own result, and one failure no longer stops the others.
- **Original files stay untouched**: old chat files are only read, never changed; the import writes new copies to `~/.codex/sessions`.

### Good to know

- **Imported copy titles**: Codex itself names each imported copy in `~/.codex/sessions` after its first message; Desk keeps the right title.
- On `8.1.0` and `8.1.1`, if the download of this update fails, **Install update** does nothing: click **Check for updates** again after two minutes, or wait for the automatic check.

### Platform note

- **macOS (Apple Silicon)** receives `8.4.1` (signed & notarized DMG, differential patch from `8.4.0`, and automatic in-app updates from every earlier version, `7.3.2` and later).
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.4.0`.

## 8.4.0

A calmer Desk and safer updates on Apple Silicon Mac: **Needs you** holds only real questions, the Captain picks up its newest rules in homes you have not edited, and every update is checked before it replaces the app.

### What's new

- **Needs you means a question for you**: a task lands in **Needs you** only while the Captain asks you something (a decision, a step only your hands can do, or something to read). A label or a "waiting on you" line no longer parks tasks there, and the Captain is refused when it tries to wait on you without asking.
- **Captain rules that keep up**: a Captain home you never edited now moves to the newest `CAPTAIN.md` and skills on its own, in one commit you can see and revert in the home's git history. Files you edited stay exactly as they are.
- **Sharper Captain playbook**: the Captain does the work it can do instead of handing it to you, makes its own pick the first option, says which task waits on which, finishes two or three outcomes before starting more, proves updates, signing and first launch by running the built app, and uses reminders instead of waiting in a shell.
- **Phone board matches the Mac**: the paired phone board now reads tasks with exactly the same rules as Desk on the Mac.
- **Latest runtime and packages**: Electrobun `2.0.9-beta.39`, Bun `1.5.0`, Hono `5.0.4`, and refreshed workspace packages.

### What's fixed

- **An update that fails quietly is reported**: when the update engine finishes without installing, CodexUse now says why and keeps running, instead of looking like it is restarting.
- **Every downloaded update is checked before it installs**: the staged app must carry CodexUse's Apple signature and app identifier, sealed whole; otherwise nothing is replaced and Settings explains why.
- **A way out after any failed install**: every install failure now offers the installer from codexuse.com, not only failed downloads.
- **No more empty leftovers next to the app**: empty `CodexUse.app.prepared-…` folders left by earlier updates are cleaned up.
- **No Inspect Element in release builds**: right-clicking a text field no longer offers the web inspector.
- **Silent Captain turns stay silent**: a Captain reply that starts with `NO_REPLY` no longer shows up as chat or worker activity.

### Good to know

- On `8.1.0` and `8.1.1`, if the download of this update fails, **Install update** does nothing: click **Check for updates** again after two minutes, or wait for the automatic check.

### Platform note

- **macOS (Apple Silicon)** receives `8.4.0` (signed & notarized DMG, differential patch from `8.3.0`, and automatic in-app updates from every earlier version, `7.3.2` and later). Before release, `8.4.0` also updated itself to a newer test build, so its own updater is proven too.
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.3.0`.

## 8.3.0

Turn Desk into a live software factory command center on Apple Silicon Mac: see running and stalled workers, 24h output, and account pool runway at a glance, kick off recurring missions in one click, and run on the latest headless engine and Electrobun runtime.

### What's new

- **Live Factory Pulse Strip in Desk**: track active workers, stalled-worker alerts with one-click jump into the stuck session, open **Needs you** decisions, tasks shipped in the last 24 hours, and your active ChatGPT account pool runway right at the top of Desk.
- **One-click Software Factory missions**: launch four structured Captain workflows straight from Desk — **Ship a feature**, **Fix a bug (repro first)**, **Audit & harden repo**, and **Parallel cleanup** — instead of writing boilerplate prompts.
- **Updated Startup-Velocity Captain playbook**: new Captain homes default to tight scope-splitting across parallel workers, concise `<= 8`-line handoffs, proof-first checks before asking for approval, and clear one-way-door escalations.
- **Latest headless engine**: synced 22 upstream engine commits bringing the MCP gateway, plugin runtime V2 context, and task/session reliability improvements.
- **Upgraded desktop runtime & dependencies**: moved to Electrobun `2.0.9-beta.36` with macOS 13.0 minimum-OS normalization for bundled native helpers, Bun `1.4.5`, Hono 5, SQLite `3.54.1` (`better-sqlite3` `13.2.0`), and refreshed workspace packages across the app.

### What's fixed

- **Desk startup `host_unavailable` 502**: fixed a startup race where Codex CLI status requests fired before the local host finished connecting on launch.
- **SQLite 3.54 JSON pruning compatibility**: wrapped scalar JSON array subqueries during provider env and diff retention cleanup so SQLite `3.54.1` preserves structured JSON arrays cleanly.
- **Account pool sign-in state sync**: derived connected-account state directly in the Pool sign-in dialog to avoid redundant effect updates when closing after sign-in.

### Good to know

- On `8.1.0` and `8.1.1`, if the download of this update fails, **Install update** does nothing: click **Check for updates** again after two minutes, or wait for the automatic check.

### Platform note

- **macOS (Apple Silicon)** receives `8.3.0` (signed & notarized DMG, differential patch from `8.2.2`, and automatic in-app updates from every earlier version, `7.3.2` and later).
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.2.2`.

## 8.2.2

Import your existing CodexUse 7 and local Codex conversations into Desk on Apple Silicon Mac, without modifying your 7.x files.

### What's new

- **Import threads from CodexUse 7 and `~/.codex`**: open **Import threads** in **Sessions** to scan conversations from CodexUse 7 profiles (`~/.codexuse/p/*` and `profile-homes/*`) and local `~/.codex`, filter or search them, and pick which ones to copy into Desk with their message and command history so you can continue right where you left off.
- **Keep imported threads visible**: imported chats appear in their own **Imported threads** section in **Sessions** regardless of age, and CodexUse 7 threads are forked into `~/.codex` under their own titles while leaving your original 7.x folders read-only.
- **Resume CodexUse 7 threads seamlessly**: continuing an imported thread created with an older CodexUse 7 provider automatically migrates it to your active Codex setup.

### What's fixed

- **Keep CodexUse 7 state untouched on startup**: reading CodexUse 7's profile and state database now works from a temporary copy instead of opening it in place, preventing SQLite `-wal` and `-shm` files from being created or modified inside your 7.x folder.

### Good to know

- On `8.1.0` and `8.1.1`, if the download of this update fails, **Install update** does nothing: click **Check for updates** again after two minutes, or wait for the automatic check.

### Platform note

- **macOS (Apple Silicon)** receives `8.2.2` (signed & notarized DMG, automatic in-app updates from every earlier version, `7.3.2` and later).
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.2.1`.

## 8.2.1

Faster Desk triage, instant board updates, automatic window recovery when macOS WebKit crashes, a 20% smaller Mac app, and the latest headless core and Captain workflow upgrades for Apple Silicon Mac.

### What's new

- **Desk quick filter & live search**: filter tasks by **All**, **Unread**, or project/product chips, or press `f` / `⌘K` to search across task keys, titles, summaries, and open questions — automatically expanding collapsed sections when filtering.
- **Instant reply triage & Send now**: replying to a `Needs you` card moves it to **Doing** in 0 ms and advances straight to the next decision card while a high-contrast floating bar holds **Send now** and **Undo** (without duplicating the open drawer's bar).
- **1-second realtime board sync**: the Desk server now watches SQLite WAL changes directly on macOS so task comments, status moves, and Captain notes appear within ~1 second without waiting for checkpoints or polling.
- **Waiting on schedule & multi-task workers**: tasks tagged **Waiting on schedule** sit cleanly under **Waiting** instead of cluttering **Doing**, workers touching multiple task keys link to every card they serve, approval-blocked workers highlight in red, and review URLs already shown as chips are no longer repeated inline.
- **Updated Captain playbook**: new Captain homes default to parallel disjoint-scope workers, stacked branches via `--base-branch`, concise `<= 8`-line worker handoffs with full logs in `scratch/`, proof-first verification, risk-matched review depth, and whole-story checks before high-stakes asks.
- **Latest headless core**: synced 124 upstream engine commits for faster Codex SSE streaming, faster diffs and thread search, improved plugin lifecycle handling, and verified Bun `1.4.5` across every workspace.
- **Smaller Mac app & download**: trimmed unused files and cross-platform binaries out of the Desk bundle, cutting the installed app from 155.6 MB to 125.1 MB and the download archive from 44.9 MB to 36.5 MB.
- **Small differential updates**: future macOS updates now ship binary patch files so in-app updates download a small delta instead of the full archive, automatically falling back to the full download if a patch cannot be applied.

### What's fixed

- **Blank window after WebKit crashes**: if the macOS WebView process crashes repeatedly and leaves the window blank, CodexUse now detects the stalled page within seconds and replaces the window at the same size, position, and open tab instead of staying blank until you quit.
- **Keep your tab on reload**: the window URL now tracks your active tab (Desk, Sessions, or Pool) so automatic WebKit reloads land back where you were.
- **ChatGPT account sign-in dialog**: fixed a status mismatch (`complete` / `error`) that kept the sign-in overlay open after connecting an account; added one-click **Copy code & open OpenAI**, automatic dialog dismissal as soon as the account connects, and direct launch from Desk's first-steps card.
- **Starting Captain & Codex CLI setup**: clicking **Start Captain** now surfaces real startup errors inline instead of failing silently, detects when the Codex CLI is missing or outdated, and offers a one-click **Install Codex CLI** button that wakes Captain automatically once installed.
- **Captain-first Desk**: removed the standalone **New task** button and modal so all work flows cleanly through Captain.
- **Automation runs with child threads**: an idle automation run is no longer auto-archived while a child thread it spawned is still running.
- **Dark-mode contrast**: floating and inline pending-reply bars keep crisp high-contrast text and actions in both Light and Dark themes.

### Good to know

- On `8.1.0` and `8.1.1`, if the download of this update fails, **Install update** does nothing: click **Check for updates** again after two minutes, or wait for the automatic check.

### Platform note

- **macOS (Apple Silicon)** receives `8.2.1` (signed & notarized DMG, automatic in-app updates from every earlier version, `7.3.2` and later).
- **Windows and Linux** stay on `7.3.2` for now; their assets are carried forward byte-identical from `v8.1.2`.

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
