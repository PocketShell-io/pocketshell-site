---
layout: post
title: "SSH Permission Denied (publickey)"
slug: ssh-permission-denied-publickey
date: 2026-12-03
reading_minutes: 3
description: "Check the fingerprint in the SSH trace against the key the server has on file."
---

I would start with the account and key from the SSH trace. I compare the fingerprint next to `Offering public key` with the fingerprints of the keys in the user's `authorized_keys` on the server.

## Compare the two SSH traces

We tried two Ed25519 keys on a local OpenSSH 9.6 server. We'd put one public key in `authorized_keys`.

After `Offering public key`, that key got `Server accepts key`. The other key got packet type 51 and then `Permission denied (publickey)`. The fingerprint from the rejected offer also showed up on the server's `Failed publickey` line. Both traces also had a type 51 before the offer.

## Identify the offer for this login

I run both of these from the client. In the SSH trace I look for the username next to `Authenticating to` and the fingerprint next to `Offering public key`. I use the second command to print the public key's fingerprint and compare it with the one in the trace.

```sh
ssh -vvv -i ~/.ssh/work_ed25519 -o IdentitiesOnly=yes dev@staging.example.com
ssh-keygen -lf ~/.ssh/work_ed25519.pub
```

For an alias such as `ssh staging`, look for `user` and `identityfile` in the output of this command. [SSH config examples](/blog/ssh-config-file/)

```sh
ssh -G staging
```

## Check the entry and its permissions

Use a working session or console to run these commands on the server as the login user. Keep a working session open until you confirm that a new login works.

```sh
ssh-keygen -lf ~/.ssh/authorized_keys
ls -ld ~ ~/.ssh ~/.ssh/authorized_keys
```

If you can't find the fingerprint, [add the public key](/blog/ssh-authorized-keys-hardening/) on a line of its own and leave the rest of `authorized_keys` alone. If the fingerprint is present, look at ownership and modes on the home directory, `.ssh`, and `authorized_keys`.

I would set the file to `600` with `chmod 600 ~/.ssh/authorized_keys` on the server. OpenSSH 9.6 refused our key after we changed the mode to `666`. We set it back to `600` and logged in with the same key. The server had logged `bad ownership or modes`, and we left sshd running.

I check the server log for the time of the failed login. On Ubuntu with systemd I pass `-u ssh`. On Fedora I pass `-u sshd`.

```sh
sudo journalctl -u ssh --since '10 minutes ago'
```
