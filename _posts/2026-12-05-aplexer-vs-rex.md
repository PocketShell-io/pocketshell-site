---
layout: post
title: "aplexer vs Rex: open CLI vs terminal multiplexer"
slug: aplexer-vs-rex
date: 2026-12-05
reading_minutes: 6
cover: /images/blog/aplexer-vs-rex.webp
comparison_product: aplexer
description: "aplexer vs Rex by Superlogical: open CLI agent sessions with scripting compared with Rex servers, Ghostty clients and phone first terminals."
keywords: [aplexer, aplexer vs rex, rex terminal multiplexer, superlogical rex, rex app, phone terminal for agents]
---

Rex is the odd one in this set. It is not a GitHub first CLI you pip install. It is Superlogical's terminal multiplexer, with home pages at [rex.app](https://rex.app/) and [superlogical.com/rex](https://www.superlogical.com/rex). Servers run on your own machines. Clients meet you on phone and desktop.

[aplexer](https://github.com/PocketShell-io/aplexer) is the open CLI next to it. Apache 2.0, local workers, every command scriptable with `--json`. Latest release I checked was v0.1.26 on 15 Nov 2026.

I did not find a single canonical Rex repo to star. I found Rex through its clients, which describe the same core: every host, session and tab on one screen, panes drawn by Ghostty, made for driving coding agents from your phone.

## What Rex is, from its clients

Two independent clients document Rex best.

[RexPocket](https://github.com/leizhiyuan/rexpocket) calls itself an Android client for Rex, the terminal multiplexer. It shows every session on your own Rex servers down to the tab, and opens any pane as a full screen terminal you type into directly. It talks to your Rex and nothing else, on LAN, over a Tailscale node built into the app, or through the computer SSH daemon. Each tab shows what runs in it, pi, Claude, Codex, an editor or a shell, with its own mark and a blue dot while a program works or waits for you. The pane is drawn by Ghostty from Rex own stream. Typing goes straight into the pane. You can send files from the phone and Rex stores them on the computer and types the path itself, so a screenshot can go straight into an agent prompt.

[Rex Rune](https://github.com/shuv1337/rex-rune) calls itself an unofficial native client for Rex, the terminal multiplexer from Superlogical. It attaches to an existing Rex server. Closing the app detaches without stopping the server or its sessions. A personal server started over SSH runs until stopped or the host restarts. On Linux with systemd, logout can end the server unless lingering is on. It is written in Rust, Linux binaries plus macOS and Windows source builds, Ghostty decoding, searchable switcher, tab grid, pane splits and zoom. Attaching never starts or changes a server. The authors state plainly they are not affiliated with Superlogical.

Together they paint one picture. Rex servers hold sessions, windows become tabs, tabs hold panes. Clients are thin, fast, phone first, and careful never to touch the server state except to attach. Discovery runs over Unix sockets, HTTPS and WSS, SSH and tailnet. That is a terminal multiplexer done as a product, not as a Unix utility.

## What aplexer is next to it

aplexer skips the product surface and keeps the runtime:

```bash
python -m pip install aplexer
a start --workspace ~/git/demo --tag review --engine codex
a list
a attach review
```

Sessions group by workspace directory with a tag you pick. Engine and profile name the agent variant. `a list` shows live agents with working, waiting or idle states. `a whoami` tells scripts where they run. `a send`, `a capture`, `a transcript`, workspace inboxes and `--json` cover automation and agent to agent handoff. Each session is its own worker with own PTY and history, plus optional cgroup-v2 caps on Linux.

Phone access with aplexer is SSH plus attach, or a browser terminal like [PocketShell](https://pocketshell.io/) into the same sessions. No native inbox app, no tab grid, no Ghostty client to install. Just an address you can type: workspace plus tag.

## Side by side

- **what you install**
  - **Rex by Superlogical:** Rex server on your machines plus clients
  - **aplexer v0.1.26:** `a` plus workers from PyPI or releases
- **primary clients**
  - **Rex by Superlogical:** phone first Ghostty clients, desktop Rune
  - **aplexer v0.1.26:** any terminal over SSH, browser via PocketShell
- **grouping**
  - **Rex by Superlogical:** hosts, sessions, tabs, panes
  - **aplexer v0.1.26:** workspace plus tag plus engine
- **what runs inside**
  - **Rex by Superlogical:** per pane icon plus blue dot for working or waiting
  - **aplexer v0.1.26:** live process plus working, waiting, idle
- **scripted control**
  - **Rex by Superlogical:** attach focused, client explicitly avoids changing servers
  - **aplexer v0.1.26:** `send`, `capture`, `transcript`, `--json`, Python client
- **agent awareness**
  - **Rex by Superlogical:** tab titles and activity marks
  - **aplexer v0.1.26:** engine labels, hooks, inboxes, transcripts
- **isolation**
  - **Rex by Superlogical:** server holds sessions, detach never stops them
  - **aplexer v0.1.26:** one worker per session, optional cgroup caps on Linux
- **source model**
  - **Rex by Superlogical:** commercial product with independent clients
  - **aplexer v0.1.26:** Apache 2.0 CLI and runtime

Sources: [rex.app](https://rex.app/), [superlogical.com/rex](https://www.superlogical.com/rex), the RexPocket and Rex Rune READMEs quoted above, and the [aplexer README](https://github.com/PocketShell-io/aplexer).

## Decision guidance

Pick Rex when the phone is the point. If you want every host and tab on one screen, full screen Ghostty panes, Tailscale without opening ports, and clients that never risk the server, Rex packaging fits. Try RexPocket on Android or Rex Rune on desktop against your own server and see if the tab grid matches how you think.

Pick aplexer when scripting is the point. If you want `a list --json` in cron, `a send` from another agent, transcripts you can grep, and sessions your existing SSH habits already reach, the CLI layer is thinner. It also fits servers where you would rather pip install than run a separate product server.

One test settles it. Start the same agent task twice, once in Rex and once with `a start --workspace "$PWD" --tag trial`. Revisit both from your phone on a bad network. Keep the one where you found the waiting prompt faster. For me that is usually the list with states, but your hands may vote for the tab grid. For a wider look across phones and workstations including plain SSH, Mosh, Herdr and Zellij, see [Rex alternatives](/blog/rex-alternatives/).

