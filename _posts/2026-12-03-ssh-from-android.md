---
layout: post
title: "How to SSH From an Android Phone"
slug: ssh-from-android
date: 2026-12-03
reading_minutes: 2
description: "An Android phone, ConnectBot, and SSH access to your server."
---

I'd keep the laptop session open to the server. It comes in handy when I need to add the public key or look up the server fingerprint.

My laptop example is `ssh -p 2222 dev@staging.example.com`. To add the host in [ConnectBot](https://play.google.com/store/apps/details?id=org.connectbot), I'd enter Username `dev`, Host `staging.example.com`, and Port `2222`. If I see Quick connect, I'd type this.

```text
dev@staging.example.com:2222
```

Tap Add host to save it. I would try the phone on the network where the laptop can reach the server. If the laptop connects over a VPN, put the phone on the VPN before trying SSH.

## A key for the phone

In ConnectBot, make an Ed25519 key with a passphrase from the Manage pubkeys menu. Copy the public key to a new line at the end of [`~/.ssh/authorized_keys`](/blog/ssh-authorized-keys-hardening/) while you're logged into the server as `dev`. Back in ConnectBot, select the key under Use pubkey authentication in the saved host and open the host from the Host List. [ConnectBot docs](https://connectbot.org/guides/add-host/)

## The key ConnectBot shows on the first login

If the app shows an Ed25519 host key, look up the fingerprint from a trusted session on the server. If that Ed25519 host key lives at the default OpenSSH path, run this.

```bash
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

If the phone shows a different key type, ask the server admin for the fingerprint of that host key. Accept the prompt once the fingerprint on the phone matches the one you checked. After I connect, I run `whoami` to check the account.

## If you can't sign in

I try the laptop from the same network. If I still can't connect, I check the hostname, port and VPN. If ConnectBot says `Permission denied (publickey)`, I can reach the SSH server. I check the key that the phone is using for this host. [Public-key troubleshooting](/blog/ssh-permission-denied-publickey/)

## Checking a coding agent on your phone

Use `uv tool install pocketshell` on the host where Claude Code or Codex is installed. Start the agent in PocketShell. In the [Android app](https://github.com/PocketShell-io/pocketshell/releases/latest), open that host and select the session. [PocketShell host setup](/#how)
