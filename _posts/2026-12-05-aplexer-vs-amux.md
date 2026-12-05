---
layout: post
title: "aplexer vs amux: which agent multiplexer fits"
slug: aplexer-vs-amux
date: 2026-12-05
reading_minutes: 8
cover: /images/blog/aplexer-vs-amux.webp
comparison_product: aplexer
description: "aplexer vs amux explained: three different amux projects compared with aplexer sessions, plus when to pick a dashboard, a TUI, or a CLI layer."
keywords: [aplexer, aplexer vs amux, amux agent multiplexer, parallel coding agents, agent control plane, tmux for agents]
---

The name amux points at three different projects. That confusion is the whole reason for this page. I checked all three on GitHub before writing, so you can tell them apart and pick the right one next to [aplexer](https://github.com/PocketShell-io/aplexer).

Short map. [mixpeek/amux](https://github.com/mixpeek/amux) is an agent control plane with a dashboard and phone apps. [andyrewlee/amux](https://github.com/andyrewlee/amux) is a TUI dashboard that runs agents in tmux sessions. [weill-labs/amux](https://github.com/weill-labs/amux) is a terminal multiplexer with an agent API. aplexer v0.1.26, latest release I checked on 15 Nov 2026, is a local CLI session layer with no dashboard and no daemon.

On the mixpeek site they note they are not affiliated with amux.sh or andyrewlee/amux. That line alone tells you how often people mix them up.

## The three amux projects

### mixpeek/amux: control plane with apps and cloud

Stars around 584 when I looked. On the source page they write that amux runs Claude Code, Codex and Gemini CLI agents in parallel from one dashboard or your phone. Workers share a task board, message each other, wait out usage limits, and keep shipping while you sleep.

Install is one line, then open https://localhost:8824:

```bash
curl -fsSL https://amux.io/install.sh | bash
```

You need tmux 3.2 or newer and at least one agent CLI. Runs on macOS and Linux. Data lives in `~/.amux` with Rust and SQLite underneath. Remote reach comes from Tailscale. Apps cover Mac, iPhone and iPad, plus Android and browser via installable web app. There is also amux Cloud on yourname.amux.io for an always on box.

What agents get: atomic task claims, peer messages, held delivery across usage limits, schedules like daily at 9am, and per worker model choice including OpenCode or Ollama. Latest tag I saw was v0.9.108 from 13 Jul 2026. License is MIT plus Commons Clause.

Pick this shape when you want a team view. Task board, schedules, phone steering, cloud when the laptop sleeps. It sits above tmux rather than replacing it.

### andyrewlee/amux: TUI over tmux and worktrees

Stars around 170 when I looked. Tagline on the source page: TUI for easily running parallel coding agents. Requires tmux 3.2 or newer and git. Workspaces are git worktrees, so a directory outside a repo cannot host one. Each agent runs in its own tmux session for isolation and persistence.

Install paths:

```bash
brew tap andyrewlee/amux
brew install amux
```

Or the install script, or `go install` with Go 1.26 or newer. Then run `amux` to open the dashboard.

Inside you get parallel agents across the main repo and workspaces, no wrappers around Claude Code, Codex, OpenCode, Droid, Cursor, Pi and others, keyboard plus mouse, diffs and terminal in one tool. Commit and merge actions run from the UI with explicit confirmations. Architecture docs describe lifecycle, PTY flow, tmux tagging and persistence. Latest tag I saw was v0.0.21 from 3 Nov 2026.

Pick this shape when you live in git worktrees and want a single TUI to start agents, view diffs, and merge branches back. It embraces tmux instead of hiding it.

### weill-labs/amux: multiplexer with agent API

Stars around 36 when I looked. Tagline on the source page: terminal multiplexer for human plus agent workflows. Picture panes where humans use keybindings and agents use CLI commands. Same panes, same state.

Install:

```bash
curl -fsSL https://raw.githubusercontent.com/weill-labs/amux/main/scripts/install-release.sh | bash
```

Also brew tap or `go install`. First server start installs its terminfo entry.

Core idea: the VT emulator parsed state is the source of truth, rendered as ANSI for humans and structured JSON for agents. Retained pane history is server owned, so attach keeps history across detach, hot reload and crash recovery.

Agent verbs:

```bash
amux capture --format json
amux send-keys pane-1 "make test" Enter
amux wait exited pane-1
amux events --filter idle
```

Latest tag I saw was v0.5.0 from 15 Apr 2026. Pick this shape when agents must drive panes programmatically with blocking waits and push events, while you watch the same grid.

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

| question | mixpeek/amux | andyrewlee/amux | weill-labs/amux | aplexer |
|---|---|---|---|---|
| primary surface | dashboard plus phone apps plus cloud | TUI dashboard | TUI grid plus CLI API | CLI plus `a` shortcuts |
| session substrate | tmux workers plus Rust server | tmux sessions | own multiplexer server | one worker per session, no daemon |
| grouping | workers plus task board | projects plus git worktrees | sessions plus panes | workspace plus tag plus engine |
| agent to agent | board plus messages | worktree isolation | send-keys plus wait plus events | workspace inboxes |
| usage limits, schedules | held delivery, loops | worktree lifecycle plus hooks | wait idle plus events | transcript plus capture, no scheduler |
| phone story | native iOS plus web app | terminal TUI only | terminal plus API | attach from any terminal incl phone |
| needs tmux | yes, 3.2 plus | yes, 3.2 plus | no | no |

## Decision guidance

Want a control plane for an agent team? Start with mixpeek/amux. Task board, schedules, phone apps and cloud fit that job. Keep aplexer for the raw session layer underneath if you like CLI scripting, or use the control plane alone.

Want one TUI for worktree based parallel work? Try andyrewlee/amux. If your flow is branch per agent and merge when green, its commit and merge keys match. aplexer fits when you would rather address sessions by workspace and tag from any shell and skip the dashboard.

Want agents to command panes and wait for results? Look at weill-labs/amux. Structured capture plus blocking waits is its core. aplexer fits when JSON status plus send and capture is enough and you prefer no server.

Want the thinnest durable layer you can script? That is where aplexer shines. No account, Apache 2.0, local files, every command takes `--json`. I use it for long runs I check from laptop and phone over SSH, with [PocketShell](https://pocketshell.io/) as the browser terminal into the same sessions.

When in doubt, match the surface to the job. Dashboard and schedules point to mixpeek. Worktrees and merge point to andyrewlee. Pane API and events point to weill-labs. Addressable CLI sessions with states and transcripts point to aplexer.

## Keep reading

- [aplexer vs tmux: agent sessions vs terminals](/blog/aplexer-vs-tmux/)
- [aplexer vs GNU Screen: agents vs classic detach](/blog/aplexer-vs-gnu-screen/)
- [aplexer vs herdr: CLI sessions vs agent desktop](/blog/aplexer-vs-herdr/)
- [aplexer vs Rex: open CLI vs terminal multiplexer](/blog/aplexer-vs-rex/)
- [aplexer: an agent multiplexer for AI coding agents](/blog/aplexer-agent-multiplexer/)
