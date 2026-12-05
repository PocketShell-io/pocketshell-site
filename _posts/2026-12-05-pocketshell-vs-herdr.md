---
layout: post
title: "PocketShell vs herdr: Agent Sessions From Any Device"
seo_title: "PocketShell vs herdr: Agent Sessions From Any Device"
slug: pocketshell-vs-herdr
date: 2026-12-05
reading_minutes: 4
description: "herdr runs coding agents in its own terminal multiplexer. PocketShell is how I reach aplexer sessions from desktop, a browser tab or Android."
keywords: [pocketshell vs herdr, herdr alternative, herdr mobile, agent multiplexer, coding agents from phone]
comparison_product: pocketshell
comparison_with: herdr
---

[herdr](https://github.com/herdrdev/herdr) is a terminal multiplexer for coding agents. Its server keeps the panes running, and each pane shows whether the agent in it is working, blocked or done. PocketShell is the app I open on my desktop, in a browser tab or on my Android phone. On the server, PocketShell's sessions run under [aplexer](/blog/aplexer-agent-multiplexer/).

I went through herdr's README and the docs on [herdr.dev](https://herdr.dev/) on December 5, 2026. GitHub had v0.9.5 as the latest release, under the Apache 2.0 license.

## Herdr TUI and the Herdr app

There are two. Herdr TUI is the terminal app in the `herdrdev/herdr` repository. The Herdr app is a desktop app for macOS, Linux and Windows. It runs on a server called herdr-core, and there are phone apps for iPhone, iPad and Android.

They don't see each other's sessions. On the mobile page, the herdr team writes that the phone app "talks to herdr-core" and that "Herdr TUI isn't supported". So if I start an agent in the TUI, I won't see it on my phone. For phone access I'd use the Herdr app and herdr-core.

## What I like in herdr

- Agent state: herdr reads the bottom of each pane and marks it idle, working or blocked. The docs list over 20 agent CLIs, Claude Code, Codex, OpenCode and Gemini CLI among them.
- Splits: workspaces, tabs and panes, tmux style prefix keys, and mouse support.
- Remote: `herdr --remote ssh://you@server` draws the UI on my machine while the panes run on the server. The docs also say you can "SSH to the server and run `herdr` there".
- Scripts: a local socket API takes JSON, so a script can split a pane, send text or wait for an agent.

The docs are clear about restarts. Detaching keeps everything running. After the server or the machine restarts, "the original processes do not survive". herdr brings back the layout and can resume supported agents.

## Where PocketShell is different

Both keep agents running after I disconnect.

For PocketShell, I install the host side once:

```bash
uv tool install pocketshell
```

The real difference is what I can open the session from:

- On the server: the Herdr TUI server or herdr-core, and aplexer for PocketShell.
- Desktop: herdr has the TUI and the Herdr app. PocketShell has an app for Linux, macOS and Windows.
- Phone: herdr has iPhone, iPad and Android apps, for herdr-core. PocketShell has Android.
- Browser tab: not in the herdr docs. PocketShell has one.

The browser tab is why I'd pick PocketShell. On a Chromebook or a work laptop where I can't install anything, I sign in and open the same session in a tab. My hosts are there, encrypted in the browser before they sync. Private keys never sync.

If I sat at a terminal all day and wanted splits, layouts and a status column for every agent, herdr gives me more of that than PocketShell's session list. On an iPhone, herdr has an app and PocketShell doesn't.

PocketShell is in alpha. Access is allowlisted, with Google sign-in. Android is an APK on [GitHub](https://github.com/PocketShell-io/pocketshell/releases/latest).

## herdr and PocketShell on one server

Each one lists its own sessions. PocketShell's list comes from aplexer, so herdr panes won't be there. The herdr docs don't mention importing sessions from other tools either.

I can still get to herdr from PocketShell. I open a shell session on that server and run `herdr`, like the herdr docs describe for SSH. Then I'm in herdr's interface, with herdr's agent states. I'd keep each agent in one place, though. An agent I start in herdr is herdr's, and one I start as a PocketShell session is aplexer's.

## Picking one

My short version:

- Mostly at a desk, want splits and agent status: herdr.
- iPhone: the Herdr app with herdr-core.
- A browser tab on machines where you can't install anything, or Android with a Linux desktop: PocketShell.
- Both already: one runtime per agent, and reach the other from a shell session.

Both leave the agents on your own machines. I'd choose by device: where will I be when an agent needs me, and does the tool have an app there? If you're also weighing Zellij, tmux or Rex for managing agent sessions and panes, see [herdr alternatives](/blog/herdr-alternatives/).

Sources: [herdr](https://github.com/herdrdev/herdr), [herdr.dev](https://herdr.dev/) and the PocketShell [Android releases](https://github.com/PocketShell-io/pocketshell/releases/latest).
