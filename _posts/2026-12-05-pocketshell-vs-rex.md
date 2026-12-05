---
layout: post
title: "PocketShell vs Rex: Remote Terminals for Coding Agents"
seo_title: "PocketShell vs Rex: Remote Terminals for Coding Agents"
slug: pocketshell-vs-rex
date: 2026-12-05
reading_minutes: 4
description: "Rex by Superlogical has a Mac app, an iPhone app and a Rex Server. I use PocketShell to reach agent sessions from Linux, a browser tab or Android."
keywords: [pocketshell vs rex, rex superlogical, rex terminal alternative, rex android, remote terminal for coding agents]
comparison_product: pocketshell
comparison_with: rex
---

[Rex](https://www.superlogical.com/rex) is a terminal app from Superlogical, the team behind Ghostty. A Rex Server on each machine keeps the sessions running, and you open them from the Mac app or the iPhone and iPad app. PocketShell is the app I open on a Linux, macOS or Windows desktop, in a browser tab or on my Android phone. On the server, PocketShell's sessions run under [aplexer](/blog/aplexer-agent-multiplexer/).

Rex opened to everyone on December 3, 2026. In the announcement, Superlogical says there's "No invite or account needed" and that Rex is free. I read the Rex site and docs two days later, on December 5.

## How Rex works

On the Rex homepage they write: "Your sessions run on a Rex Server on your machine, local or remote, so they keep going when you disconnect".

Here's what I found in the docs:

- Remote machines: Rex Server has to be installed there, with `rex` on the PATH for SSH. The client finds the server over SSH or starts it.
- Other ways in: Tailscale and Unix sockets. On Linux the default is Unix sockets only.
- Agents: `rex skill setup` covers Claude Code, Codex, OpenCode and Pi.
- Protocols: OSC 7501 for program status and OSC 7577 for resume, both published as open protocols.
- Scripts: `rex run`, `rex wait` and `rex capture`.

## Where they differ

Both work the same way at the core: a server on the machine keeps sessions alive, and apps come and go. What differs is which devices have an app.

- On the server: Rex Server, and aplexer for PocketShell.
- Desktop: Rex has macOS, Windows in alpha, and Linux in development. PocketShell has Linux, macOS and Windows.
- Phone: Rex has iPhone and iPad, with Android coming soon. PocketShell has Android.
- Browser tab: Rex hasn't shipped one. PocketShell has one.

That list is most of my answer. With a Mac and an iPhone, I'd look at Rex first. It's a native app for both. With an Android phone, a Linux desktop, or a work laptop where all I have is a browser, PocketShell has an app there and Rex doesn't yet.

PocketShell also syncs my host list. Hosts I save on the desktop show up in the web app, encrypted in the browser before they sync. Private keys never sync.

The PocketShell apps, the host CLI and aplexer are public repositories under [PocketShell-io on GitHub](https://github.com/PocketShell-io). I didn't find a source repository or a license on the Rex pages.

PocketShell is in alpha. Access is allowlisted, with Google sign-in.

On the server I install it with:

```bash
uv tool install pocketshell
```

## Rex and PocketShell on one server

Rex Server and aplexer are separate programs, and neither one's docs say anything against running both on a Linux server. Each app lists only its own sessions. If I start Claude Code from the Rex app, it lives in Rex Server. If I start it from PocketShell, it lives in aplexer.

Say I had a Mac and an Android phone. I'd put the agents I check from the phone in PocketShell and use Rex on the Mac for the rest. What I'd avoid is starting the same agent in both and then not knowing which one is editing the repository.

## Picking one

Here's how I'd choose:

- Mac and iPhone or iPad: Rex. Native on both, and free.
- Android phone: PocketShell. Rex says Android is coming soon.
- Linux desktop, or a locked-down laptop with only a browser: PocketShell.
- Windows: both have desktop builds. Rex's Windows client is in alpha for testers who enroll.
- A mix of devices: run both on one server, with each agent in one of them.

Both keep the work on your machines. I'd list the devices I actually carry and pick the tool that has an app on each. If you also want to compare plain SSH with tmux, Mosh, Herdr or Zellij alongside PocketShell, see the broader [Rex alternatives](/blog/rex-alternatives/) guide.

Sources: [Rex](https://www.superlogical.com/rex) and [PocketShell-io on GitHub](https://github.com/PocketShell-io).
