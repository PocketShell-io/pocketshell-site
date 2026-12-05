---
layout: post
title: "aplexer vs tmux: agent sessions vs terminals"
slug: aplexer-vs-tmux
date: 2026-12-05
reading_minutes: 4
cover: /images/blog/aplexer-vs-tmux.webp
comparison_product: aplexer
description: "Compare how aplexer and tmux run coding agents over SSH, from reconnecting to a session to setting memory limits on Linux."
keywords: [aplexer, aplexer vs tmux, tmux alternative, agent multiplexer, ai agent session manager, tmux for claude code, manage claude code sessions]
---

You can start Claude Code in tmux, close your laptop and come back to it later. If several panes hold agents, you can read their output to see who asked for approval. With aplexer you can check for a reported waiting state in `a list`.

## Start a Session Over SSH

Both tools keep the terminal open when an SSH connection drops. In tmux you give a session a name and can open several panes or windows inside it. Start a shell session named `deploy`.

```bash
tmux new -s deploy
tmux detach
tmux ls
tmux attach -t deploy
```

In aplexer each session has one terminal. The working directory and tag identify it. To run this example, install aplexer from PyPI with Python 3.11 or newer.

```bash
python -m pip install aplexer
a start --workspace "$PWD" --tag shell -- /bin/bash -l
a list
a attach --workspace "$PWD" --tag shell
```

Press Ctrl-b then d to detach in either tool. If you attach again later, aplexer redraws the screen from the state its worker held while you were away.

## Check Which Agent Needs Input

Say you started Codex in one directory and Claude Code in another. In tmux you can name the panes and read their output with `tmux capture-pane`. In aplexer you can start Codex with a tag and look up its state from another terminal.

```bash
a start --workspace ~/git/pocketshell --tag review --engine codex
a list
```

The list groups sessions by directory and shows the engine. With the supported hooks installed, it also shows an agent as waiting when the agent reports that it needs input. If you need to see the prompt, use `a capture review --screen`. Use `a transcript review` for the agent timeline.

A script can read `a --json list` or send input with `a send`. Agents in the same workspace can leave messages for each other.

## Put a Memory Limit on One Session

A tmux server can hold many sessions. If that server dies, all its sessions end. You can run separate tmux servers with separate sockets, then configure each one as needed.

aplexer starts one worker for each session. On Linux with cgroup v2 delegation you can set a memory limit and a process limit when you launch an agent.

```bash
a start --engine codex --memory 2G --pids 100
```

If a session goes over its memory limit, Linux can kill that session's processes while the other sessions keep running. The host can still run out of memory for other reasons. aplexer also runs on macOS and Windows. It rejects launches with these limits on those platforms.

Alexey Grigorev describes his move from separate tmux servers to one worker per session in [Why I Stopped Using tmux and Built aplexer](https://aishippingblog.com/p/aplexer-why-i-stopped-using-tmux).

## Choosing Between tmux and aplexer

Use tmux if you want to split a terminal into panes for logs, builds and shells. Try [aplexer](/aplexer/) if you mainly need to check which agents are waiting. You can reconnect to each session by directory and tag.

If you attach to an aplexer session from your phone and laptop at the same time, both see the smaller terminal size. With the default tmux sizing policy, the most recently active client determines the window size.

The examples refer to [tmux 3.8](https://github.com/tmux/tmux/wiki) and [aplexer 0.1.26](https://github.com/PocketShell-io/aplexer/releases). For pane layouts and other tools, see the [tmux alternatives guide](/blog/tmux-alternatives/).
