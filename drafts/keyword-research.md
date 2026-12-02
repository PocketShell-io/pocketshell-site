# PocketShell blog: keyword research & content plan

Date: 2026-09-11. Grounded in live search-result scans (sources at the bottom).

## Search Console priorities from December 2 2026

The [December 2 review](search-console-2026-12-02.md) records all 111 disclosed
queries for November 3–30, compared live with October 6–November 2. Both
windows contain 28 complete, nonoverlapping days. Property impressions rose
from 900 to 1,882 (+109.1%), while clicks fell from 13 to 9 and displayed CTR
fell from 1.4% to 0.5%. Current disclosed rows contain 454 impressions and one
click; omitted queries prevent attributing the remaining eight clicks.

The next editorial order is **authorized_keys, mobile SSH diagnosis and
refresh, then configuration examples**. `ssh authorized_keys` improved from
19 impressions at position 32.3 to 56 at 12.2. Path variants now rank near
9.5–9.7 with 19 combined impressions. Prioritize direct answers for server-side
file location, setup, permissions, comments and the observed restart/reload
questions in the existing hardening guide, with verified technical guidance.

Mobile intent remains relevant, but `ssh from ipad` now averages 42.1 versus
10.8 and `ssh on ipad` 55.0 versus 11.0 on small samples. Check landing pages,
indexing/canonical state and device/country mix before changing titles. Then
clarify the existing guide's native-app/browser options and key setup. Keep
config examples third: broad `ssh config` has 32 impressions at position 91.1.
Watch `receive packet type 51 ssh` (11 impressions, 62.3) for an improvement
to existing troubleshooting coverage. Agent/multiplexer terms remain small;
preserve PocketShell human-access and Hub orchestration ownership boundaries.

Exclude the unrelated `ipgfhome ash console table` query from SSH priorities:
its 59 impressions at position 3.1 map to the mobile guide, but do not indicate
SSH demand. Do not turn ambiguous or one-impression terms into separate posts.
No public articles changed during this collection. Earlier dated snapshots
remain historical; use the live equal-period comparison above for this review.

### Historical October 16 priorities

The [October 16 review](search-console-2026-10-16.md) records all 99 disclosed
queries for the requested September 17–October 14 window: 740 property
impressions, 8 clicks, 1.1% CTR, and average position 22.8. The chart only
displays September 23–October 14. Disclosed queries account for 214 impressions
and zero clicks; omitted queries prevent assigning the 8 clicks to a term.

Editorial order is now **mobile SSH, authorized_keys, then configuration
examples**. Recurring iPad queries remain near positions 10. Four leading
authorized_keys variants total 40 impressions, including newly observed
`ssh authorized_keys` at position 25.7; move this guide ahead of the broad
config rewrite. Strengthen the existing mobile guide's direct answer and
browser path, put server-side file location/setup near the top of the
authorized_keys guide, and make config examples/create/edit tasks easy to find.
New PuTTY-on-iOS variants support a small alternatives section in the mobile
guide, after checking current product claims. Keep agent content relevant,
but its newly observed terms still have only 1–2 impressions each.

The October 2 capture below uses a different overlapping window. The additional
71 disclosed terms are newly observed in our notes, not proof of demand growth;
do not calculate equal-period gains from these snapshots. Use the October 16
snapshot as the first dated 28-day baseline and preserve exact dates and chart
coverage in subsequent fortnightly reviews. These are planning updates only;
the public articles have not been revised by this collection.

### Historical October 2 baseline

The [query baseline and SEO priorities](search-console-2026-10-02.md) records
all 28 disclosed queries, including impressions and average positions. Use
this first-party evidence to set the next editorial order: improve the existing
iPad/iPhone SSH guide, then the SSH configuration guide, then authorized_keys
location and setup coverage. Several iPad SSH queries already average positions
9–10; broad configuration terms mostly rank much lower.

The sample is small: disclosed rows account for 55 impressions and no clicks,
while property totals are 235 impressions and 3 clicks. It supports testing these
priorities, not claims about market search volume. Keep the agent cluster for
product relevance while gathering more evidence. This order supersedes the
original publication cadence below for the next content updates.

## Strategy

PocketShell's audience searches for **SSH how-tos, not "web SSH client"** (that
latter query is dominated by Termius/Blink comparison sites we can't beat yet).
So the plan is: rank for evergreen SSH problems, and mention PocketShell once,
naturally, where it genuinely solves a pain the article just described
(e.g. "you can do this whole flow from a browser tab"). One mention per post,
after the reader got full value. No pricing talk, no "switch to us".

## Cluster 1 — AI agents over SSH (primary, timely, low competition)

This cluster is growing fast (Claude Code / Codex CLI on remote boxes) and the
existing results are forum threads and half-working scripts — beatable.

| Keyword | Intent | Post | PS mention |
|---|---|---|---|
| run claude code on remote server | how-to | ✅ drafted: `2026-09-ssh-ai-agents-remote-machines.md` | yes, end |
| codex cli headless ssh authentication | how-to | same post, own H2 | yes |
| ai agent ssh remote machine setup | how-to | same post | yes |
| keep claude code running after ssh disconnects | how-to | ✅ drafted: `2026-09-tmux-persistent-ssh-sessions.md` | yes |
| configure remote server with ai agent | how-to | same as row 1 | yes |

## Cluster 2 — Evergreen SSH fundamentals (high volume, competitive but durable)

| Keyword | Intent | Post (outline) | PS mention |
|---|---|---|---|
| ssh config file example / ssh config aliases | how-to | `~/.ssh/config` from zero: Host blocks, wildcards, per-host keys/ports, `Include`, multiplexing (`ControlMaster`/`ControlPersist`), `ProxyJump`. Final section: "your config on every machine" — sync problem → PS keeps the host list in your account | light |
| ssh tunnel / port forwarding tutorial | how-to | Local/remote/dynamic forwarding with real examples (Jupyter, Postgres, SOCKS proxy), `ServerAliveInterval`, troubleshooting. PS mention only in "further reading" | minimal |
| permission denied (publickey) | troubleshooting | Decision-tree post: key perms (600/700), `ssh -v`, `authorized_keys` format, SELinux restorecon, agent forwarding vs ProxyJump. PS mention: not needed — pure SEO play | none |
| ssh key management best practices | how-to | ed25519 vs RSA, passphrases + ssh-agent, `Keychain`/`keychain` tool, rotation, hardware keys (`-sk`), authorized_keys options (restrict, from=). PS: none | none |
| ssh into ec2 instance / connect to VPS | how-to | ".pem → permanent setup" post: move key, config entry, user choice (ubuntu/ec2-user/admin), security groups, session manager alternative. PS mention: connect from any machine afterward | light |

## Cluster 3 — Mobile & browser server admin (closest to buying intent)

| Keyword | Intent | Post (outline) | PS mention |
|---|---|---|---|
| ssh from ipad / iphone / android | how-to | ✅ drafted: `2026-09-ssh-from-ipad-iphone.md` (apps landscape, key setup, mosh, keyboard, browser route) | yes, as one option |
| browser based ssh client | commercial | Roundup post — list competitors honestly *including ourselves as one row*. Ranks eventually, converts well | yes |
| manage server from chromebook / locked-down laptop | how-to | Corporate-laptop angle: no installs allowed, browser is your only tool → SSH in a tab | yes |
| raspberry pi remote access | how-to | Classic Pi post: enable SSH, keys, dynamic DNS, Tailscale, port-forwarding warnings. PS mention: check on the Pi from your phone | light |

## Cluster 4 — Terminal workflow (top/mid funnel)

| Keyword | Intent | Post (outline) | PS mention |
|---|---|---|---|
| tmux vs screen | informational | Comparison + cheat-sheet table; "which should you learn in 2026" | light |
| ssh keeps disconnecting / timeout | troubleshooting | `ServerAliveInterval`, NAT timeouts, MTU, Mosh, autossh. PS: reconnects are cheap when the terminal is a tab | light |
| dotfiles management | how-to | The "same environment everywhere" problem (dotfiles repos, bare git). PS mention: same problem for hosts | light |

## Cluster 5 — Managing a fleet of agents (day-two ops; aplexer-led)

Intent shift from "get an agent running" to "I have N agents on M machines —
how do I run them". People search: managing many agents, agents over SSH,
checking on agents from a phone. ✅ drafted 2026-09-12, all four cross-linked.

| Keyword | Intent | Post | PS mention |
|---|---|---|---|
| aplexer / agent multiplexer / tmux alternative for agents | brand + comparison | ✅ `2026-09-aplexer-agent-multiplexer.md`: identity model (workspace+tag+engine), isolation, engines/profiles/shortcuts, whoami, inboxes, transcript | yes, closing section |
| run multiple ai agents / multiple claude code sessions in parallel | how-to | ✅ `2026-09-multiple-ai-coding-agents.md`: git worktrees, named sessions, status board, sequencing, blast radius | light |
| manage/monitor ai agents over ssh | how-to | ✅ `2026-09-manage-ai-agents-over-ssh.md`: list states, attach on purpose, send/capture/transcript, kill/forget/cap | yes, "one view across servers" |
| claude code from phone / check agents from phone | how-to | ✅ `2026-09-check-ai-agents-from-phone.md`: 30-second check-in, aliases, voice input, field setup from aishippingblog | yes, browser route |

## Cadence

1/week. Order: AI-agents post → tmux post → ssh-config → permission-denied →
mobile SSH → tunneling → rest. Cluster 5 shipped as a batch on 2026-09-12.
Each post: ≥1 working code block per H2, no
fluff intro, `Further reading` linking 2–3 other cluster posts (internal
linking matters more than any single keyword).

## Research sources

- [How to log into Codex CLI on a remote server](https://medium.com/@djangoist/how-to-log-into-codex-cli-on-a-remote-server-0798162da0b2)
- [Script that allows you to use Codex CLI in remote SSH (r/ChatGPTCoding)](https://www.reddit.com/r/ChatGPTCoding/comments/1n4vqg2/script_that_allows_you_to_use_codex_cli_in_remote/)
- [How I code from the gym — any AI tool, one command (SSH + tmux)](https://stacktoheap.com/blog/2026/02/15/how-i-code-from-the-gym-part-2/)
- [SSH Connection Manager: run AI agents on a remote server (agentsroom.dev)](https://agentsroom.dev/features/ssh-connections)
- [15 SSH Config Tricks That Save You Hours](https://medium.com/@obaff/15-ssh-config-tricks-that-save-you-hours-4ac68ecc3e4f)
- [SSH Config File: Hosts, Keys, ProxyJump & Examples (GoLinuxCloud)](https://www.golinuxcloud.com/ssh-config/)
- [tmux for Beginners: Keep Your SSH Work Running](https://alanmervitz.com/2026/03/07/tmux-for-beginners-keep-your-ssh-work-running/)
- [Use screen to keep SSH sessions alive between connections](https://embedjournal.com/screen-keep-ssh-sessions-alive-between-connections/)
- [Keep Claude Code Running After SSH Disconnects (tmux guide)](https://codeongrass.com/blog/how-to-keep-claude-code-running-after-terminal-close/)
- [Best SSH clients for iPad in 2026 (TermAI)](https://termai.sh/blog/best-ssh-client-ipad)
- [Termius — free SSH client for iPad](https://termius.com/free-ssh-client-for-ipad)
- [The system I built to ship code from a phone (AI Shipping Blog)](https://aishippingblog.com/p/the-system-i-built-to-ship-code-from) — field material for the check-from-phone post
- [I built an AI agent team for software development (AI Shipping Blog)](https://aishippingblog.com/p/i-built-an-ai-agent-team-for-software) — field material for the parallel-agents post
- [aplexer README](https://github.com/PocketShell-io/aplexer) — every command in the cluster-5 posts is verified against it
