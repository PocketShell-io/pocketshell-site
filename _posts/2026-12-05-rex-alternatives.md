---
layout: post
title: "Rex Alternatives for Remote Terminals Across Devices"
seo_title: "Rex Alternatives for Remote Terminals Across Devices"
slug: rex-alternatives
date: 2026-12-05
reading_minutes: 6
description: "Rex has released apps only for macOS and iOS. Options for Linux desktops, Android phones and browser-only laptops, checked December 5, 2026."
keywords: [rex alternatives, superlogical rex alternative, rex terminal alternative, remote terminal phone workstation, rex linux android]
comparison_product: pocketshell
comparison_with: rex-alternatives
---

[Rex](https://www.superlogical.com/rex) from Superlogical runs a Rex Server on each machine and connects to it from a native `libghostty` app. On December 5, 2026 that app is released for macOS and iOS only. On Linux desktops, Android phones and browser-only laptops, you need something else. Pick by the device that lacks a client and by whether you can install a server on every host.

The short version:

- No new server allowed: SSH with tmux, plus Mosh or Eternal Terminal on unreliable networks.
- Linux or Windows desktop with an Android phone, open source: Herdr with `herdr-core`.
- A browser client from a terminal multiplexer: Zellij.
- Android, desktop and a browser tab on the same sessions: PocketShell with aplexer.
- Keep Rex Server and add a client: RexPocket on Android or Rex Rune on Linux.

PocketShell runs this site and builds aplexer. We ran `tmux 3.4` and `aplexer 0.1.26` on Linux. The rest comes from official pages read on December 5, 2026.

## Rex platform support on December 5, 2026

Superlogical's [download page](https://www.superlogical.com/rex/download) and [installation docs](https://www.superlogical.com/rex/docs/installation) list:

- macOS app, which bundles Rex Server: released, macOS 15 or later.
- iPhone and iPad app: released on the App Store, iOS 26 or later.
- Windows app: invite-only alpha, Windows 10 1809 or later.
- Linux desktop and Android apps: "Coming soon" and "In development".
- Server only: Linux (glibc 2.26+ or Alpine 3.21), FreeBSD 14.0+ and Windows 10 1809+, on x86-64 and ARM64.
- Browser client: none listed.

Rex is free to use, and Superlogical publishes its protocols, but the site lists no public source repository or open-source license for Rex. Superlogical's [remote access docs](https://www.superlogical.com/rex/docs/linux/remote-access) explain that Rex Server listens only on Unix sockets on Linux and FreeBSD, and on a named pipe on Windows. Superlogical recommends `ssh://` because Rex uses the SSH login to decide who has access. Built-in Tailscale and Tailscale Serve are the other ways to connect.

## SSH with tmux, Mosh or Eternal Terminal

If you can't add a daemon to a host, SSH with [tmux](https://github.com/tmux/tmux) still works on Linux, macOS and BSD.

We checked 3.4 on Linux:

```bash
tmux new -d -s work
tmux attach -t work
```

A detached session keeps running after the connection drops, and `attach` reconnects to the same shell. On a phone, plain SSH drops when the phone switches from Wi-Fi to cellular. [Mosh](https://mosh.org/) logs in over SSH, then switches to UDP, shows your keystrokes before the server answers, and only syncs the visible screen. [Eternal Terminal](https://eternalterminal.dev/) stays on TCP, reconnects after IP changes and supports `tmux -CC`.

On iOS, [Blink Shell](https://blink.sh/) runs both Mosh and SSH, and on Android, Termux packages OpenSSH and Mosh. None of these shows agent status.

## Herdr with herdr-core

Like Rex, [Herdr](https://herdr.dev/) pairs a server with native apps. The app, `herdr-core` and Herdr TUI are all Apache 2.0. Herdr's [download page](https://herdr.dev/download/) lists desktop apps for macOS (Apple silicon), Linux (x86_64 and arm64) and Windows (x86_64). Its [mobile page](https://herdr.dev/mobile/) lists iPhone, iPad and Android apps that reach `herdr-core` over SSH with no Herdr account in between. `herdr-core` reads agent status over OSC 7501, the protocol Rex also uses.

Herdr has no browser client. Its phone apps work only with `herdr-core`, not with Herdr TUI. See [Herdr alternatives](/blog/herdr-alternatives/) for that split.

## Zellij with its web client

[Zellij](https://zellij.dev/) v0.46.1 is an open-source multiplexer for Linux, macOS and Windows. Its [agents page](https://zellij.dev/agents) documents an inbox on `Ctrl o + i`. It sorts agents such as Claude Code and Codex CLI into needs you, working, done and failed.

The [web client docs](https://zellij.dev/documentation/web-client) give these commands to start a browser server:

```bash
zellij web --create-token
zellij web
```

Zellij requires an HTTPS certificate to listen on anything other than `127.0.0.1` unless you turn that check off in config. Zellij has no phone apps, so a phone reaches it through SSH or the browser.

## PocketShell and aplexer (our products)

[aplexer](https://github.com/PocketShell-io/aplexer) (Apache 2.0) runs each session in its own worker on the host, labelled by workspace, tag and engine:

```bash
a start --workspace ~/git/demo --tag review --engine codex --memory 2G --pids 256
a list --json
```

`--memory` and `--pids` set optional Linux cgroup-v2 limits. In our test, a session started with `--memory 512M --pids 64` reported both limits in `a status --json`.

[PocketShell](https://pocketshell.io/) opens those sessions from Linux, macOS and Windows apps, an Android APK on [GitHub](https://github.com/PocketShell-io/pocketshell/releases/latest) or a browser tab. The browser app syncs an encrypted host list and never syncs private keys. PocketShell has no iOS app or Ghostty pane grid, and it's an allowlisted alpha with Google sign-in. See [PocketShell vs Rex](/blog/pocketshell-vs-rex/) and [aplexer vs Rex](/blog/aplexer-vs-rex/) for the direct comparisons.

## Third-party clients for Rex Server

If Rex Server already works on your hosts and only a client is missing, two GitHub projects add one:

- [RexPocket](https://github.com/leizhiyuan/rexpocket) is an arm64 Android app that connects over SSH, the LAN or a built-in Tailscale node, and draws panes with Ghostty's emulator. Its README credits Superlogical's Rex and doesn't say whether it's affiliated.
- [Rex Rune](https://github.com/shuv1337/rex-rune) (MIT) ships Linux binaries for x86_64 and aarch64, and macOS and Windows build from source. Its README says it isn't affiliated with Superlogical and that attaching never starts, stops or changes a server or session.

Neither comes from Superlogical, so a Rex Server update can break them.

## Reasons to stay with Rex

Stay with Rex if your machines are a Mac on macOS 15+ and an iPhone or iPad on iOS 26+.

tmux and aplexer keep a process running while you're disconnected and attach you to it again, but a reboot ends the process. Rex's [Session Restore](https://www.superlogical.com/rex/docs/features/session-restore) brings tabs and panes back after a server restart, and programs that report through the [Program Resume Protocol (OSC 7577)](https://www.superlogical.com/rex/docs/build/program-resume.md) start again. Claude Code is supported, and Pi is supported from 1.6.1. Codex, OpenCode and Gemini CLI come back as a shell in the last folder.

Rex also includes Lua scripting through `init.lua` and `rex do`, plus the CLI commands `rex run`, `rex wait` and `rex capture`.
