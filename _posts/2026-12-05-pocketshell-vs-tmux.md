---
layout: post
title: "PocketShell vs tmux: SSH Client or Session Runtime?"
seo_title: "PocketShell vs tmux: Client vs Session Runtime"
slug: pocketshell-vs-tmux
date: 2026-12-05
reading_minutes: 4
description: "tmux keeps shells running on a server. PocketShell is how I reach agent sessions from my laptop, a browser tab or my Android phone."
keywords: [pocketshell vs tmux, tmux alternative for ai agents, tmux from phone, ssh client vs tmux, persistent ssh sessions]
comparison_product: pocketshell
comparison_with: tmux
---

[tmux](https://github.com/tmux/tmux) runs on the server. When my SSH connection drops, the shells in tmux keep running and I attach again later. PocketShell is what I open on my laptop, in a browser tab or on my Android phone to get to the sessions on that server. On the server, PocketShell's sessions run under [aplexer](/blog/aplexer-agent-multiplexer/), not tmux.

## The app on your device and the thing on the server

Say I'm on my laptop and run `ssh dev@staging.example.com`. Then `ssh` is my client. On Android I'd use ConnectBot or the PocketShell app instead. If I shut the laptop, the connection drops.

Claude Code still runs because of something on the server: tmux, or aplexer if I use PocketShell. I call that the session runtime.

tmux is only the runtime, so I pick a client myself. PocketShell is the clients, and its host CLI installs aplexer.

Side by side, they look like this:

- Where it runs: tmux is on the server. PocketShell is on your devices, plus a CLI on the server.
- What keeps sessions: the tmux server, or aplexer for PocketShell.
- What you connect with: any SSH client for tmux. PocketShell has desktop, web and Android apps.
- Which agent is running: tmux doesn't know. PocketShell shows it for each session.

## When tmux is enough

tmux is on every Linux server I use. It's ISC licensed, and 3.8 came out on September 9, 2026. If I'm at my laptop, run shells, and connect with plain `ssh`, I use tmux and nothing else. My [tmux guide](/blog/tmux-persistent-ssh-sessions/) has the config I start with.

tmux doesn't know what's in a pane. If Codex in window 3 is waiting for me to approve something, tmux won't tell me. And on a phone I'd need an SSH client, a key on the phone, and Ctrl-b on a touch keyboard before I see anything.

## When I'd use PocketShell

On the host I run this once:

```bash
uv tool install pocketshell
```

In the app I add the host, pick a folder and start Claude Code, Codex, OpenCode or a shell. I can start it from the desktop app and open the same session later from Android or a browser.

Things tmux leaves to me:

- Host list: hosts I save on the desktop show up in the web app. The list is encrypted in the browser before it syncs.
- Keys: private keys never sync. In the web app the key is encrypted in that browser and goes over WSS to the bridge when I connect.
- Agents: each session shows which agent runs in it.

PocketShell is in alpha. Access is allowlisted, with Google sign-in. Android is an APK on [GitHub](https://github.com/PocketShell-io/pocketshell/releases/latest). Desktop builds for Linux, macOS and Windows are on the [desktop releases page](https://github.com/PocketShell-io/pocketshell-desktop/releases/latest).

## Using tmux and PocketShell on the same server

PocketShell won't list your tmux sessions, since its list comes from aplexer.

To get to one, I open a shell session in PocketShell and run:

```bash
tmux attach -t work
```

tmux also runs inside a PocketShell session.

I tried it on December 5, 2026 with tmux 3.4 on Ubuntu:

```bash
a start --workspace /tmp/ps-coexist --tag tmux-inside \
  -- tmux new-session -s inside
a list
```

`a list` showed one session, `tmux-inside`, engine `shell`, and its screen had the tmux status bar. So for PocketShell the whole tmux window is one shell session. When I want to see an agent's state in the list, I start that agent as its own session.

## Picking one

Here's how I'd choose:

- Laptop, plain shells, no agents: tmux and `ssh`.
- Coding agents you check from a phone or browser: PocketShell.
- Lots of tmux habits: keep tmux for your panes and put the agents in PocketShell. Both run on the same server.
- iPhone or iPad: PocketShell has no iOS app. Use tmux with an iOS SSH client, see [SSH from an iPad or iPhone](/blog/ssh-from-ipad-iphone/).

I decide by where I'll be when I need the session. At the laptop, tmux is fine. On the couch with my phone, I open PocketShell. If you're weighing other multiplexers or agent runtimes too, see our [tmux alternatives guide](/blog/tmux-alternatives/).

Sources: [tmux](https://github.com/tmux/tmux) and the PocketShell [Android](https://github.com/PocketShell-io/pocketshell/releases/latest) and [desktop](https://github.com/PocketShell-io/pocketshell-desktop/releases/latest) release pages.
