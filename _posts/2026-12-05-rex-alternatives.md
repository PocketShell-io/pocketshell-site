---
layout: post
title: "Rex Alternatives for Remote Terminals Across Devices"
seo_title: "Rex Alternatives for Remote Terminals Across Devices"
slug: rex-alternatives
date: 2026-12-05
reading_minutes: 7
description: "I checked Rex platform limits on December 5, 2026 and compared plain SSH with tmux, Mosh, Herdr, Zellij and PocketShell across phones and desktops."
keywords: [rex alternatives, superlogical rex alternative, rex terminal alternative, remote terminal phone workstation, rex linux android]
comparison_product: pocketshell
comparison_with: rex-alternatives
---

I looked at [Rex](https://www.superlogical.com/rex) from Superlogical when comparing remote terminals for phones and workstations. Rex runs a Rex Server on each machine and pairs it with a native `libghostty` app. On a Mac and an iPhone that already works. Once I tried to map it onto a Linux desktop or an Android phone, I hit missing clients. The same happened on a work laptop where I can only open a browser.

Full disclosure up front: I work on PocketShell and aplexer, so keep that in mind when I mention them below. I tested `tmux 3.4` and `aplexer 0.1.26` locally on Linux. Everything else here comes from reading each project's official docs on December 5, 2026, not from speed or latency benchmarks.

## Rex platform support on December 5, 2026

Superlogical separates the Rex Server from the Rex client apps.

On the [Rex download page](https://www.superlogical.com/rex/download) and [installation docs](https://www.superlogical.com/rex/docs/installation), they list these builds:

- macOS app (bundles Rex Server): released, needs macOS 15 or later.
- iPhone and iPad app: released on the App Store, needs iOS 26 or later.
- Windows app: in alpha for testers who join through Discord, needs Windows 10 1809 or later.
- Linux desktop app: listed as "Coming soon" and "In development".
- Android app: listed as "Coming soon" and "In development".
- Server only: released for Linux (glibc 2.26+ or Alpine 3.21), FreeBSD 14.0+ and Windows 10 1809+ on x86-64 and ARM64.
- Browser app: none listed.

On the [Rex remote access page](https://www.superlogical.com/rex/docs/linux/remote-access), they write that Rex Server listens only on Unix sockets on Linux and FreeBSD by default. On Windows it listens on a local named pipe. They recommend connecting over `ssh://` right now because Rex checks identity from the transport. Built-in Tailscale and Tailscale Serve are the other ways in.

## Criteria for switching

Before picking an alternative, I'd answer three things:

- Which devices need a working client today? A Linux desktop, an Android phone or a browser-only laptop rules out waiting on a roadmap.
- Can I install a custom server on every machine? On shared hosts or short-lived VMs, plain SSH and `tmux` are often the only things allowed.
- Do I need an agent status inbox? OSC 7501 lets coding agents report working, blocked or done, while plain `tmux` just shows raw terminal output.

## Plain SSH with tmux, Mosh or Eternal Terminal

Sometimes I don't want another daemon on a server at all. Plain SSH with [tmux](https://github.com/tmux/tmux) still covers Linux, macOS and BSD with zero vendor lock-in.

On this Linux machine I checked `tmux 3.4`:

```bash
tmux new -s work
```

Detach and the shell keeps running. On a phone, though, plain SSH drops whenever Wi-Fi switches to cellular.

Two transports fix that without a proprietary terminal app. On [mosh.org](https://mosh.org/), the maintainers write that Mosh logs in over SSH and then uses UDP with local echo so keystrokes stay responsive on bad networks. Their docs also note that Mosh doesn't do native scrollback or `tmux` control mode. [Eternal Terminal](https://eternalterminal.dev/) uses TCP with `etserver` on the host, reconnects across IP changes, and keeps native scrollback and `tmux -CC`.

For phone clients, [Blink Shell](https://blink.sh/) runs Mosh and SSH on iOS, and Termux gives Android local OpenSSH and Mosh binaries. [Termius](https://termius.com/) ships SSH apps across iOS, Android, macOS, Windows and Linux. There's no cross-host agent inbox here, yet any SSH server works right away.

## Herdr with herdr-core

[Herdr](https://herdr.dev/) is the closest open-source match to Rex's dedicated-server design.

On December 5, 2026, the [Herdr download page](https://herdr.dev/download/) and [mobile page](https://herdr.dev/mobile/) list Apache 2.0 code for `herdr-core`, the desktop app and the older TUI:

- Desktop apps: macOS (Apple silicon), Linux (x86_64 and arm64) and Windows (x86_64).
- Phone apps: iPhone, iPad and Android, talking straight to `herdr-core` over SSH or Tailscale with no account or relay.
- Status: `herdr-core` uses the same OSC 7501 Program Status Protocol, so agents show up as working, done or needs you.
- Custom UI: layouts, mods and themes sit in `~/.config/herdr-app`, where an agent can edit them.

Herdr has no browser client. On the mobile page they also write that the phone app talks to `herdr-core` and doesn't support Herdr TUI. That means TUI sessions won't appear on your phone. I wrote more on that split in [herdr alternatives](/blog/herdr-alternatives/) and [PocketShell vs herdr](/blog/pocketshell-vs-herdr/).

## Zellij for TUI panes and browser access

[Zellij](https://zellij.dev/) (v0.46.1 on December 5, 2026) is an open-source Rust multiplexer for Linux, macOS and Windows. On the [Zellij agents page](https://zellij.dev/agents), they document an inbox (`Ctrl o + i`) for Claude Code, Codex CLI, OpenCode and Pi. It groups sessions by needs you, working, done or failed. It also runs in its own window with `zellij terminal` and desktop notifications.

For remote browser access, the [Zellij web client docs](https://zellij.dev/documentation/web-client) describe a built-in server:

```bash
zellij web --create-token
zellij web
```

They note that listening outside `127.0.0.1` requires an HTTPS certificate unless you explicitly override that setting. Zellij doesn't ship native iOS or Android apps, so phone access goes through SSH or the browser.

## PocketShell and aplexer (affiliated)

[PocketShell](https://pocketshell.io/) and [aplexer](https://github.com/PocketShell-io/aplexer) are our own tools, so compare this directly with the independent options above.

On the server, `aplexer` (Apache 2.0, `0.1.26` checked locally) runs one worker per session with workspace, tag and engine labels.

It also supports `--json` output and optional Linux cgroup-v2 caps:

```bash
a start --workspace ~/git/demo --tag review --engine codex
a list --json
```

PocketShell connects to those same sessions from Linux, macOS and Windows desktop apps, an Android APK on [GitHub](https://github.com/PocketShell-io/pocketshell/releases/latest), or a browser tab. The browser app syncs an encrypted host list and never syncs private keys. PocketShell is still in allowlisted alpha with Google sign-in, and we don't have an iOS app or a native Ghostty pane grid. For the direct two-way notes, see [PocketShell vs Rex](/blog/pocketshell-vs-rex/) and [aplexer vs Rex](/blog/aplexer-vs-rex/).

## Unofficial clients on top of Rex Server

If you want to keep Rex Server on your hosts and only fix a missing client, two independent GitHub projects exist:

- [RexPocket](https://github.com/leizhiyuan/rexpocket): an unofficial Android client that connects to Rex Server over LAN, built-in Tailscale or SSH and draws panes with Ghostty.
- [Rex Rune](https://github.com/shuv1337/rex-rune): an unofficial Rust client with Linux binaries (plus macOS and Windows source builds) that attaches without changing server state.

Both repos state they aren't affiliated with Superlogical. Because Rex is still changing, a server upgrade can break an unofficial client, so I'd treat them as a stopgap.

## Cases where staying with Rex makes sense

I wouldn't switch away from Rex if it already fits my devices:

- My main machines are a Mac on macOS 15+ and an iPhone or iPad on iOS 26+, and I want a free native `libghostty` app on both.
- I want [Rex Session Restore](https://www.superlogical.com/rex/docs/features/session-restore) and the Program Resume Protocol (OSC 7577), which Superlogical documents as restarting supported tools like Claude Code after a server reboot instead of leaving empty shells.
- I want Lua scripting (`init.lua` and `rex do`) together with `rex run`, `rex wait` and `rex capture` in one tool.

## Short summary by device mix

Here's how I'd pick based on what I actually use:

- Mac and iPhone or iPad, fine with closed source: stay with Rex.
- Linux or Windows desktop with Android or iPhone, want open source and OSC 7501 status: try Herdr with `herdr-core`.
- Servers where I can't install a new daemon: plain SSH with `tmux`, plus Mosh or Eternal Terminal on flaky networks, and Blink Shell or Termius on mobile.
- Terminal multiplexer with an agent inbox and self-hosted web access: try Zellij.
- Android phone, Linux desktop or a browser-only laptop with CLI scripting on the server: look at PocketShell and aplexer.
