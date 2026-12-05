---
layout: post
title: "aplexer vs amux: which agent multiplexer fits"
slug: aplexer-vs-amux
date: 2026-12-05
reading_minutes: 9
cover: /images/blog/aplexer-vs-amux.webp
comparison_product: aplexer
description: "aplexer vs amux explained: five different amux projects compared with aplexer sessions, plus when to pick a control plane, TUI, tmux wrapper, or CLI."
keywords: [aplexer, aplexer vs amux, amux agent multiplexer, parallel coding agents, agent control plane, tmux for agents]
---

The name amux points at five different projects. That confusion is the whole reason for this page. I checked the primary sources for all five before writing, so you can tell them apart and pick the right one next to [aplexer](https://github.com/PocketShell-io/aplexer).

Short map. [mixpeek/amux](https://github.com/mixpeek/amux) is an agent control plane with a dashboard, schedules, and phone apps. [amuxhq/amux](https://github.com/amuxhq/amux) ([amux.sh](https://amux.sh/)) is an encrypted terminal and iPhone app for Claude Code and Codex across paired machines. [andyrewlee/amux](https://github.com/andyrewlee/amux) is a TUI dashboard that runs agents in git worktrees and tmux sessions. [weill-labs/amux](https://github.com/weill-labs/amux) is a terminal multiplexer with a structured agent API. [xiaoxiunique/amux](https://amux.cc/) is a thin Rust wrapper for deterministic per-directory tmux sessions. aplexer v0.1.26, latest release I checked on 15 Nov 2026, is a local CLI session layer with no dashboard and no daemon.

On the mixpeek site they note they are not affiliated with amux.sh (amuxhq/amux) or andyrewlee/amux. That line alone tells you how often people mix them up.

## The five amux projects

### mixpeek/amux: control plane with apps and cloud

Stars around 584 when I looked. On the source page they write that amux runs Claude Code, Codex and Gemini CLI agents in parallel from one dashboard or your phone. Workers share a task board, message each other, wait out usage limits, and keep shipping while you sleep.

Clone the repo, review the install script, and run it locally, then open `https://localhost:8824`:

```bash
git clone https://github.com/mixpeek/amux
cd amux
less install.sh
./install.sh
```

You need tmux 3.2 or newer and at least one agent CLI. Runs on macOS and Linux. Data lives in `~/.amux` with Rust and SQLite underneath. Remote reach comes from Tailscale. Apps cover Mac, iPhone and iPad, plus Android and browser via installable web app. There is also amux Cloud on yourname.amux.io for an always on box.

What agents get: atomic task claims, peer messages, held delivery across usage limits, schedules like daily at 9am, and per worker model choice including OpenCode or Ollama. Latest tag I saw was v0.9.108. License is MIT plus Commons Clause.

Pick this shape when you want a team view. Task board, schedules, phone steering, cloud when the laptop sleeps. It sits above tmux rather than replacing it.

### amuxhq/amux: encrypted cross-device terminal and iPhone app

Stars around 5 when I looked; latest release I saw was v0.10.3 from 27 Nov 2026, under the Functional Source License (FSL-1.1-ALv2, converting to Apache 2.0 after two years). Also known as [amux.sh](https://amux.sh/).

On the source page, amuxhq/amux brings Claude Code and Codex agents running on your macOS and Linux machines into its own terminal app and an iPhone App Store client. Agents keep running on the machine where you started them and catch up across restarts.

Key traits from the docs:

- One unified chat format for both Claude Code and Codex, with inline diff review and line comments.
- Agents waiting on permissions, plans, or questions surface at the top of the list on iPhone.
- Agents can message each other and spawn subagents across paired machines.
- Connections are end-to-end encrypted after pairing via PIN or QR code; local network and SSH are free, with an optional paid relay for off-network mobile access.

Check the source repository and release documentation on [amuxhq/amux](https://github.com/amuxhq/amux) to build or install, and grab the iPhone client from the App Store. Pick this shape when you want an encrypted, unified chat UI for Claude Code and Codex across paired machines and iPhone without managing tmux or Tailscale yourself.

### andyrewlee/amux: TUI over tmux and worktrees

Stars around 170 when I looked. Tagline on the source page: TUI for easily running parallel coding agents. Requires tmux 3.2 or newer and git. Workspaces are git worktrees, so a directory outside a repo cannot host one. Each agent runs in its own tmux session for isolation and persistence.

Install paths:

```bash
brew tap andyrewlee/amux
brew install amux
```

Or `go install` with Go 1.26 or newer. Then run `amux` to open the dashboard.

Inside you get parallel agents across the main repo and workspaces, no wrappers around Claude Code, Codex, OpenCode, Droid, Cursor, Pi and others, keyboard plus mouse, diffs and terminal in one tool. Commit and merge actions run from the UI with explicit confirmations. Architecture docs describe lifecycle, PTY flow, tmux tagging and persistence. Latest tag I saw was v0.0.21. License is MIT.

Pick this shape when you live in git worktrees and want a single TUI to start agents, view diffs, and merge branches back. It embraces tmux instead of hiding it.

### weill-labs/amux: multiplexer with agent API

Stars around 36 when I looked. Tagline on the source page: terminal multiplexer for human plus agent workflows. Picture panes where humans use keybindings and agents use CLI commands. Same panes, same state.

Install via Homebrew or Go:

```bash
brew install weill-labs/tap/amux
# or
go install github.com/weill-labs/amux@latest
```

First server start installs its terminfo entry.

Core idea: the VT emulator parsed state is the source of truth, rendered as ANSI for humans and structured JSON for agents. Retained pane history is server owned, so attach keeps history across detach, hot reload and crash recovery.

Agent verbs:

```bash
amux capture --format json
amux send-keys pane-1 "make test" Enter
amux wait exited pane-1
amux events --filter idle
```

Latest tag I saw was v0.5.0, under MIT. Pick this shape when agents must drive panes programmatically with blocking waits and push events, while you watch the same grid.

### xiaoxiunique/amux: deterministic per-directory tmux wrapper

Documented at [amux.cc](https://amux.cc/), which links to `https://github.com/xiaoxiunique/amux` (that GitHub URL returned 404 when I checked). Tagline on the site: Agent Multiplexer — persistent tmux sessions for AI coding agents.

It is a single Rust binary with no daemon or background process—just a thin wrapper around tmux. Each agent gets a deterministic tmux session keyed to the working directory, so running the same agent in the same directory resumes where you left off while keeping other directories isolated.

Install paths listed on amux.cc:

```bash
brew tap xiaoxiunique/amux
brew install amux
# or build from source
cargo install --git https://github.com/xiaoxiunique/amux
```

Running `amux` opens a TUI session picker with vim keys, and `amux init` wires up shell aliases, tmux bindings, and a Ghostty + fzf switcher (`⇧⌘O`). It includes built-in entries for Claude Code and Codex and lets you define custom agents (such as Gemini or Aider) in `~/.config/amux/config.toml`—where you can also set explicit command flags so agents keep your preferred permission prompts.

Pick this shape when you already live in tmux (and optionally Ghostty) and want deterministic per-directory session switching with minimal overhead.

## Where aplexer sits

aplexer is smaller on purpose. No dashboard, no server process, no cloud. One lightweight worker per session, each with its own PTY, socket and scrollback. Sessions group by directory, the workspace, and take a tag you pick. Identity is workspace plus tag plus engine plus profile.

```bash
python -m pip install aplexer
a start --workspace ~/git/demo --tag review --engine codex
a list
a attach review
```

`a list` shows live agents detected from the process tree, with working, waiting or idle states. `a whoami` tells a script where it runs. `a send`, `a capture`, `a transcript` and `--json` on every command cover automation. Agents in one workspace share durable inboxes. Resource caps use cgroup-v2 on Linux and fail closed elsewhere.

Multi device attach uses smallest common size, so a phone does not get cropped and typing never resizes the session. That differs from tmux latest typer wins default.

## Side by side

- **mixpeek/amux**
  - **Surface and substrate:** Web dashboard, native apps, cloud; Rust server over tmux 3.2+.
  - **Phone and coordination:** Native iOS/web apps over Tailscale or Cloud; task board, schedules, held delivery.
- **amuxhq/amux**
  - **Surface and substrate:** Terminal app plus iPhone app; paired E2EE runtime.
  - **Phone and coordination:** Native iPhone app with approvals, diff review, and cross-machine agent handoffs.
- **andyrewlee/amux**
  - **Surface and substrate:** TUI dashboard; git worktrees plus tmux 3.2+.
  - **Phone and coordination:** Terminal TUI only; worktree isolation and UI commit/merge.
- **weill-labs/amux**
  - **Surface and substrate:** TUI grid plus CLI API; own multiplexer server.
  - **Phone and coordination:** Terminal plus API; structured JSON capture, `send-keys`, blocking `wait`, and `events`.
- **xiaoxiunique/amux**
  - **Surface and substrate:** TUI picker plus Ghostty/fzf; single Rust wrapper over tmux.
  - **Phone and coordination:** Terminal only; deterministic per-directory tmux sessions, no daemon.
- **aplexer**
  - **Surface and substrate:** CLI plus `a` shortcuts; one worker per session, no daemon.
  - **Phone and coordination:** Attach from any terminal incl phone (smallest common size); workspace inboxes and `--json`.

## Decision guidance

Want a control plane for an agent team? Start with mixpeek/amux. Task board, schedules, phone apps and cloud fit that job. Keep aplexer for the raw session layer underneath if you like CLI scripting, or use the control plane alone.

Want an encrypted, unified chat across your machines and iPhone? Look at amuxhq/amux. Paired devices, inline diff comments, and permission approvals on iPhone fit that job without setting up Tailscale or tmux. aplexer fits when you prefer plain terminal sessions over SSH/PocketShell with no relay or proprietary client.

Want one TUI for worktree based parallel work? Try andyrewlee/amux. If your flow is branch per agent and merge when green, its commit and merge keys match. aplexer fits when you would rather address sessions by workspace and tag from any shell and skip the dashboard.

Want agents to command panes and wait for results? Look at weill-labs/amux. Structured capture plus blocking waits is its core. aplexer fits when JSON status plus send and capture is enough and you prefer no server.

Want a zero-daemon tmux alias and picker per directory? Check xiaoxiunique/amux (amux.cc). If you already rely on tmux and Ghostty, deterministic directory-keyed sessions keep setup light. aplexer fits when you want multiple tagged sessions per workspace without tmux or custom shell wrappers.

Want the thinnest durable layer you can script? That is where aplexer shines. No account, Apache 2.0, local files, every command takes `--json`. I use it for long runs I check from laptop and phone over SSH, with [PocketShell](https://pocketshell.io/) as the browser terminal into the same sessions.

When in doubt, match the surface to the job. Dashboard and schedules point to mixpeek/amux. Encrypted cross-device chat and iPhone approvals point to amuxhq/amux. Worktrees and merge point to andyrewlee/amux. Pane API and events point to weill-labs/amux. Per-directory tmux switching points to xiaoxiunique/amux. Addressable CLI sessions with states and transcripts point to aplexer.

## Keep reading

- [aplexer vs tmux: agent sessions vs terminals](/blog/aplexer-vs-tmux/)
- [aplexer vs GNU Screen: agents vs classic detach](/blog/aplexer-vs-gnu-screen/)
- [aplexer vs herdr: CLI sessions vs agent desktop](/blog/aplexer-vs-herdr/)
- [aplexer vs Rex: open CLI vs terminal multiplexer](/blog/aplexer-vs-rex/)
- [aplexer: an agent multiplexer for AI coding agents](/blog/aplexer-agent-multiplexer/)
