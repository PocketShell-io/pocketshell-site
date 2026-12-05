---
layout: post
title: "Herdr Alternatives for Managing Coding Agent Sessions"
seo_title: "Herdr Alternatives for Managing Coding Agent Sessions"
slug: herdr-alternatives
date: 2026-12-05
reading_minutes: 6
description: "Herdr TUI sessions don't show up in Herdr's phone apps, and neither Herdr product has a browser client. Zellij, tmux, Rex and aplexer compared."
keywords: [herdr alternatives, herdr-core alternative, herdr tui alternative, coding agent session manager, terminal multiplexer for agents]
comparison_product: pocketshell
comparison_with: herdr-alternatives
---

[Herdr](https://herdr.dev/) is two products that don't share sessions. Herdr TUI is a terminal multiplexer. The Herdr app runs on `herdr-core`, a headless server, and adds desktop and phone apps.

Pick a replacement for the Herdr product you use:

- Zellij, if you want one TUI with an agent inbox and a browser client.
- tmux, on servers where you can't install anything new.
- Rex, if you work on a Mac with an iPhone and want agents started again after a server restart.
- aplexer with PocketShell, for scripted sessions with Linux resource limits and access from a browser tab.

PocketShell runs this site and builds aplexer. We ran `tmux 3.4` and `aplexer 0.1.26` on Linux. The rest comes from official pages read on December 5, 2026.

## Herdr on December 5, 2026

The [Herdr site](https://herdr.dev/) lists the app, `herdr-core` and Herdr TUI under Apache 2.0. The [TUI](https://herdr.dev/tui/) detects 22 agents without setup and adds remote machines over SSH. The app runs on macOS (Apple silicon), Linux (x86_64 and arm64) and Windows (x86_64). The iPhone, iPad and Android apps connect to `herdr-core` over SSH, with no Herdr account or Herdr server in between.

How the TUI and `herdr-core` compare:

- Agents started in the TUI don't show up on a phone. Herdr's [mobile page](https://herdr.dev/mobile/) states: "Herdr TUI isn't supported".
- `herdr-core` reads agent status over OSC 7501. An agent can start a helper with `hc run --bg` and message it with `hc send`. Layouts, keys and themes are plain files in `~/.config/herdr-app`.
- After a reboot or a `herdr-core` stop, panes come back with a shell in the same folder and the agent isn't restarted, according to the Herdr FAQ. For the TUI, the [TUI page](https://herdr.dev/tui/) says the opposite: it brings the layout back and resumes sessions after a restart.
- Neither has a browser client.

## Zellij: a TUI with an agent inbox and a web client

[Zellij](https://zellij.dev/) v0.46.1 is the closest open-source replacement for Herdr TUI. Its [agents page](https://zellij.dev/agents) documents an inbox on `Ctrl o + i`. It sorts agents such as Claude Code, Codex CLI and OpenCode into four groups: needs you, working, done and failed. You can answer a waiting prompt from the live preview, and `zellij terminal` opens the same sessions in Zellij's own window.

The [web client docs](https://zellij.dev/documentation/web-client) give these commands to start a browser server:

```bash
zellij web --create-token
zellij web
```

Zellij requires an HTTPS certificate to listen on anything other than `127.0.0.1` unless you set `dangerously_allow_web_serving_without_a_certificate`. Zellij has no phone apps and nothing like `hc run` for agents to start helpers.

## tmux: plain sessions on servers you don't control

[tmux](https://github.com/tmux/tmux) has no agent status, but most Linux and BSD hosts already package it, and any SSH client can reach it. On a shared machine where you can't install `herdr-core`, that usually makes tmux the pick.

We checked 3.4 on Linux:

```bash
tmux new -d -s work
tmux capture-pane -pt work -S -50
```

A detached session keeps running after SSH drops, and `tmux attach -t work` reconnects to the same process. A reboot ends it, and you have to script a view across several machines over SSH yourself.

## Rex: native rendering and resume after a restart

[Rex](https://www.superlogical.com/rex) from Superlogical pairs a server with native apps, like `herdr-core`. Rex Server reads agent status over its [Program Status Protocol (OSC 7501)](https://www.superlogical.com/rex/docs/build/program-status.md). The app is built on `libghostty`. The CLI has `rex run`, `rex wait`, `rex capture` and `rex send`, plus Lua scripting through `rex do`.

Rex's [Session Restore page](https://www.superlogical.com/rex/docs/features/session-restore) says tabs and panes return after a server restart. Programs that report a resume command through the [Program Resume Protocol (OSC 7577)](https://www.superlogical.com/rex/docs/build/program-resume.md) are started again. The Session Restore table marks Claude Code as supported and Pi from 1.6.1. Codex, OpenCode, Gemini CLI, Copilot CLI and Crush come back as a shell in the last working directory.

Rex is free to use, and Superlogical publishes the protocols, but its site lists no public source repository or open-source license for Rex. Superlogical's [download page](https://www.superlogical.com/rex/download) lists released apps only for macOS 15+ and iOS 26+. Windows is an invite-only alpha, and Superlogical marks the Linux desktop and Android apps "Coming soon". For those devices, see [Rex alternatives](/blog/rex-alternatives/).

## aplexer and PocketShell (our products)

[aplexer](https://github.com/PocketShell-io/aplexer) (Apache 2.0) is a session runtime with no pane layout. Each session gets its own worker.

You address a session by workspace, tag and engine:

```bash
a start --workspace ~/git/demo --tag review --engine codex --memory 2G --pids 256
a send review "cargo test" --enter
a capture review --screen
a list --json
```

`--memory` and `--pids` set Linux cgroup-v2 limits for that one session. In our test, a session started with `--memory 512M --pids 64` reported both limits in `a status --json`. Like tmux, aplexer keeps a session running while you're disconnected and attaches you to the same process later. It doesn't restart agents after a reboot.

[PocketShell](https://pocketshell.io/) opens those sessions from Linux, macOS and Windows apps, an Android APK or a browser tab. It has no iOS app and is an allowlisted alpha with Google sign-in. See [aplexer vs herdr](/blog/aplexer-vs-herdr/) and [PocketShell vs herdr](/blog/pocketshell-vs-herdr/) for the direct comparisons.

## Reasons to stay with Herdr

Herdr is the better fit if you want one Apache 2.0 app on macOS, Linux and Windows. Its phone apps also reach your machines directly over SSH. It also fits if your agents already delegate through `hc run --bg` and `hc send`. It also fits teams that customize the app by editing `~/.config/herdr-app`.
