---
layout: post
title: "aplexer vs herdr: CLI sessions vs agent desktop"
slug: aplexer-vs-herdr
date: 2026-12-05
reading_minutes: 7
cover: /images/blog/aplexer-vs-herdr.webp
comparison_product: aplexer
description: "aplexer vs herdr for coding agents: local CLI session layer with states and scripting compared with the herdr desktop, phones and herdr-core."
keywords: [aplexer, aplexer vs herdr, herdr agent desktop, herdr-core, coding agent runtime, agent multiplexer]
---

herdr is hard to miss. Around 54k stars on [herdrdev/herdr](https://github.com/herdrdev/herdr) when I looked, tagline the runtime your coding agents live on, home at [herdr.dev](https://herdr.dev/). It is a native app for running coding agents that you shape by asking. Every window in their gallery is herdr, remade by someone's agent.

[aplexer](https://github.com/PocketShell-io/aplexer) is the opposite surface. No app window, no gallery, no account. A local CLI that keeps agent sessions addressable from any terminal. Latest release I checked was v0.1.26 on 15 Nov 2026. herdr tag I saw was v0.9.5 from 14 Oct 2026.

Both keep agents running after you close the window. They differ in where you meet the agents.

## What herdr is

On the source page they describe three layers. The app is the face. herdr-core is a small server on your machine that actually runs the terminals. Spaces hold repos, tabs hold tasks. Quit the app, update it, even let it crash, and every terminal stays where it was because the server owns it.

Key facts from herdr.dev:

* each agent tells herdr whether it works, is done, or waits on you, over OSC 7501, an open status protocol. One line makes your own script an agent too.
* use a space per repo and a tab per task. Sidebar and tab show who needs you.
* add any machine you reach over SSH. Its spaces and agents join the same sidebar and keep running while the laptop sleeps. Tailscale works too.
* phones join over the app on iPhone, iPad and Android. See who needs you, open the real terminal, type or paste a screenshot.
* layout, sidebar, tabs, keys and themes live as plain files in `~/.config/herdr-app` with an AGENTS.md that explains them to your agent. Ask and your agent rewrites the app.
* open source under Apache 2.0 across app, herdr-core and TUI. The older TUI keeps working but shares no agents with the new app.

Commands I noted:

```bash
curl -fsSL https://releases.herdr.dev/app/install.sh | sh
hc ls
hc events
hc machine add vps
```

`hc` is the herdr-core view of the same herd. Inbox sorts by needs you, working, idle. The FAQ is honest about limits: reboot stops programs, panes come back with a shell in the same folder, but herdr does not restart an agent or resume its work.

## What aplexer is

aplexer keeps one idea: sessions you can name from any shell. No app to open, no layout to keep. Install from PyPI with Python 3.11 or newer, then:

```bash
python -m pip install aplexer
a start --workspace ~/git/demo --tag review --engine codex
a list
a attach review
```

Identity is workspace plus tag plus engine plus profile. Profiles live in `~/.config/aplexer/config.toml` with auto discovery for known config dirs. Shortcuts collapse a launch to two letters like `a - coz`.

`a list` groups by workspace and shows the live agent per row from the process tree, with working, waiting or idle. `a whoami` reports session, workspace, engine and profile to hooks. `a send`, `a capture --screen`, `a transcript`, workspace inboxes and `--json` on every command cover scripting. Per session cgroup-v2 caps on Linux isolate a runaway. macOS and Windows containment is process based with no limit backend.

Attach follows smallest common size across devices. Phone down, laptop up, no resize on keystroke.

## Side by side

- **main surface**
  - **herdr:** native desktop plus phones, remade by agents
  - **aplexer v0.1.26:** CLI `a` in any terminal
- **what keeps running**
  - **herdr:** herdr-core server
  - **aplexer v0.1.26:** one worker per session, no daemon
- **grouping**
  - **herdr:** spaces per repo, tabs per task
  - **aplexer v0.1.26:** workspace dir plus tag plus engine
- **who needs me**
  - **herdr:** sidebar plus tab badges plus inbox
  - **aplexer v0.1.26:** `a list` states plus phone attach
- **status protocol**
  - **herdr:** OSC 7501 from agents
  - **aplexer v0.1.26:** hooks plus process detection
- **remote machines**
  - **herdr:** SSH machines in one sidebar
  - **aplexer v0.1.26:** SSH to the box, then `a list`
- **customization**
  - **herdr:** layouts, mods, themes as files
  - **aplexer v0.1.26:** TOML profiles plus shortcuts
- **scripted control**
  - **herdr:** `hc` plus agent driven UI edits
  - **aplexer v0.1.26:** `send`, `capture`, `transcript`, `--json`, Python client
- **after reboot**
  - **herdr:** panes return with shell, agents do not resume
  - **aplexer v0.1.26:** same: records stay, work does not resume by itself
- **license**
  - **herdr:** Apache 2.0
  - **aplexer v0.1.26:** Apache 2.0

## Decision guidance

Pick herdr when you want an agent desktop. Custom layouts, gallery, phone inbox, multi machine sidebar, and an app your agent can reshape. If you like seeing the herd and tapping the one that needs you, that surface fits.

Pick aplexer when you want sessions in the terminal and nothing else. SSH from anywhere, `a list` before you attach, scripts that capture or nudge runs, per session caps on a Linux box. No app state to sync, no window to keep open.

They can overlap in one setup. I have seen teams run agents in aplexer on servers and steer them from herdr style sidebars or from [PocketShell](https://pocketshell.io/) browser tabs. The rule I use: if the question is which window looks right, choose herdr. If the question is which session address scripts can type, choose aplexer.

Try both with one repo. Start an agent in herdr and one with `a start --workspace "$PWD" --tag trial`. Check each from your phone. The one you actually reopen after a week is your answer. For a broader comparison including Zellij, tmux and Rex, see [herdr alternatives](/blog/herdr-alternatives/).

