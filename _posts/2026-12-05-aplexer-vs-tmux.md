---
layout: post
title: "aplexer vs tmux: agent sessions vs terminals"
slug: aplexer-vs-tmux
date: 2026-12-05
reading_minutes: 7
cover: /images/blog/aplexer-vs-tmux.webp
comparison_product: aplexer
description: "aplexer vs tmux for AI agents: named agent sessions, working/waiting states, transcripts and scripting compared with classic terminal multiplexing."
keywords: [aplexer, aplexer vs tmux, tmux alternative, agent multiplexer, ai agent session manager, tmux for claude code, manage claude code sessions]
---

You know the tmux loop by heart. You SSH in, start a build or an agent in a named session, detach with Ctrl-b d, and attach later from anywhere. I still use it for shells. It is in every distro repo, it survives drops, and five commands cover most days.

Trouble starts when every pane holds a coding agent. Which pane is Claude and which is Codex? Which one asked for approval ten minutes ago? Which directory was it in? tmux cannot answer any of that. A pane only has the nickname you typed. I have stared at `window3` more times than I want to admit.

[aplexer](https://github.com/PocketShell-io/aplexer) keeps the part tmux gets right, sessions that outlive the connection, and adds the part tmux never had. Each session knows which agent runs inside it, in which directory, and under which tag. Version v0.1.26 was the latest release I checked on 15 Nov 2026. tmux 3.8 was the latest I checked on 9 Sep 2026.

## What tmux does well

tmux is a terminal multiplexer. On the project page they describe it plainly: create, access and control terminals from a single screen, detach and reattach later. That is the whole promise and it holds.

The docs live at [github.com/tmux/tmux](https://github.com/tmux/tmux) with a wiki and a FAQ. Install is one line on Debian or Fedora. The workflow I actually use:

```bash
tmux new -s deploy
tmux detach
tmux ls
tmux attach -t deploy
```

A dropped connection counts as a detach. Reconnect and `main` is still there. For shell work this stays the right answer. Name sessions by task, use panes for supervision with Ctrl-b %, and scripting with `tmux send-keys` when you need to kick jobs from cron.

Release 3.8 added floating panes, modal panes, new layout strings, remain-on-exit failed-key, and built in light and dark themes. If you live in panes all day, that update is worth reading in the CHANGES file.

## Where tmux stops helping with agents

One tmux server hosts every session. A runaway agent that eats memory can take the whole server down, bystanders included. There is no per session memory cap in tmux itself.

A pane has no identity beyond its title. `a list` in aplexer groups by workspace and shows the engine in each row. tmux `ls` shows names you typed. After three parallel runs, which is which? You attach to find out, which costs a terminal and your train of thought.

An agent inside a pane cannot ask where it runs. There is no which session am I question in tmux, so hooks and scripts cannot adapt to the session they live in.

## What changes with aplexer

aplexer is Linux native with ports for macOS and Windows. Install from PyPI with Python 3.11 or newer:

```bash
python -m pip install aplexer
```

You get the `a` command for daily use, the `aplexer` worker binary behind each session, and a Python client. No daemon to babysit. A worker exists only while its session does.

Your first session looks familiar:

```bash
a start --workspace "$PWD" --tag shell -- /bin/bash -l
a list
a attach --workspace "$PWD" --tag shell
```

Detach is the same Ctrl-b d you already know. The workload keeps running. The worker keeps a live model of terminal state while detached, so `a attach` repaints the screen as the workload left it.

Three differences matter in practice.

First, sessions have an address, not a nickname. Workspace plus tag plus engine plus profile. `~/git/pocketshell` with tag `review` is a real thing you can type from anywhere:

```bash
a start --workspace ~/git/pocketshell --tag review --engine codex
a list
```

Second, every `a list` row shows which agent aplexer sees running right now, detected from the live process tree at query time. States like working, waiting and idle tell you which session needs you before you attach. Waiting usually means a permission prompt blocks on you.

Third, isolation is per session. Each session runs in its own worker process with its own socket and PTY, its own scrollback history, and optionally its own cgroup-v2 limits on Linux. On the source page they write that a capped session gets OOM killed alone while the rest keep running. Capped launches fail closed on macOS and Windows, where containment is process group based with no resource limit backend.

A few verbs I use daily:

```bash
a                  # status board: workspaces, states, what needs you
a here             # create or reattach the main session here
a send review "cargo test" --enter
a capture review --screen --plain
a transcript review
```

`a whoami` inside a session reports workspace, tag, engine and profile. Hooks use that. Agents in the same workspace can message each other over durable inboxes. From outside, `a --json list` gives the same view to scripts.

Multi device attach follows a simple rule. The session runs at the size every attached terminal can show, the smallest height and width in play. Attach a phone and the session follows the phone down. Close it and the session returns to the laptop size with no keystroke. Typing never resizes anything. That differs from tmux default window-size latest, where the device that typed last takes over.

## Side by side

- **survives disconnect**
  - **tmux 3.8:** yes, reattach later
  - **aplexer v0.1.26:** yes, worker keeps running
- **how sessions are named**
  - **tmux 3.8:** name you typed
  - **aplexer v0.1.26:** workspace plus tag plus engine
- **what is running inside**
  - **tmux 3.8:** unknown until you attach
  - **aplexer v0.1.26:** live process detection in `a list`
- **which session needs me**
  - **tmux 3.8:** attach and look
  - **aplexer v0.1.26:** working, waiting, idle states
- **one agent eats memory**
  - **tmux 3.8:** whole server at risk
  - **aplexer v0.1.26:** per session cgroup cap on Linux
- **scripted control**
  - **tmux 3.8:** `send-keys`, control mode
  - **aplexer v0.1.26:** `send`, `capture`, `--json`, Python client
- **agent transcript**
  - **tmux 3.8:** scrollback only
  - **aplexer v0.1.26:** agent JSONL timeline plus screen capture
- **agent to agent messages**
  - **tmux 3.8:** no
  - **aplexer v0.1.26:** durable inboxes per workspace
- **multi device size**
  - **tmux 3.8:** latest typer wins by default
  - **aplexer v0.1.26:** smallest common size, no resize on keystroke

Sources I used: the [tmux README](https://github.com/tmux/tmux) and [tmux wiki](https://github.com/tmux/tmux/wiki), the CHANGES entry for 3.8, and the [aplexer README](https://github.com/PocketShell-io/aplexer) plus its [releases page](https://github.com/PocketShell-io/aplexer/releases).

## Decision guidance

Stay with tmux when the panes hold shells, builds, log tails, migrations, or one off remote work. It is everywhere, it is stable, and the five commands above are enough.

Pick aplexer when the panes hold AI coding agents. If you run Claude, Codex or Gemini in parallel, if you check runs from a second device, if you want a script to list states or nudge a stuck run without attaching, the identity model pays off fast.

Many of us end up with both. I keep tmux for `deploy` and `logs`. I keep agents in aplexer where `a list` tells me who waits. That split is also how [PocketShell](https://pocketshell.io/) runs its session layer under the browser terminal. For a broader look at GNU Screen, Zellij, Byobu, and herdr alongside aplexer, see our [tmux alternatives guide](/blog/tmux-alternatives/).

