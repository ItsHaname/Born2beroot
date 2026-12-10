---
layout: default
title: Born2beroot
---

*A system administration project from 1337 Coding School (42 Network), by Hanane AIT BAH (haait-ba).*

## The challenge

Build a Linux server from scratch inside a virtual machine, with **no graphical interface**, and secure it following strict rules: encrypted disk, logical volumes, mandatory access control, firewall, hardened SSH, strict sudo, a strong password policy and a monitoring script.

I chose **Rocky Linux** (a RHEL rebuild) instead of Debian to practise the tools used in enterprise environments: SELinux, firewalld and dnf.

![Architecture](images/architecture.png)

## Architecture at a glance

| Layer | What I set up | Why |
|---|---|---|
| Virtualization | VirtualBox, 20 GB dynamic VDI, NAT + port forwarding | Isolated lab, reachable over SSH only |
| Storage | `/boot` in clear, everything else in **LUKS** → **LVM** (XFS) | Data at rest is unreadable without the passphrase; volumes can grow |
| Access control | **SELinux** in Enforcing mode | Even root-owned services are confined |
| Network | **firewalld**: only port 4242 open | Smallest possible attack surface |
| Remote access | **SSH** on 4242, root login disabled | No direct root, every action traceable |
| Privileges | **sudo**: 3 tries, TTY required, secure path, full I/O logs | Least privilege + audit trail |
| Passwords | PAM **pwquality** + expiry policy | Resistance to brute force and reuse |
| Monitoring | Bash script broadcast with `wall` every 10 min by **cron** | Health of the server at a glance |

## Storage

<!-- TODO: paste your `lsblk` screenshot here: ![lsblk](images/lsblk.png) -->

Explain in 3–4 sentences why `/boot` stays unencrypted, why `/var/log` is separated, and why XFS + LVM.

## Security choices

<!-- TODO: one short paragraph per item, with a screenshot each -->

- **SELinux** — what it is, and the port issue you met with SSH.
- **firewalld** — default-deny, what you removed from the default zone.
- **SSH** — custom port, no root login.
- **sudo** — your rules and what the logs look like.
- **Password policy** — the rules and a rejected password example.

## Monitoring

<!-- TODO: screenshot of the wall message -->

Describe what the script reports and where each value comes from (`/proc`, `free`, `df`, `ss`…).

## Problems I ran into

<!-- TODO: the most valuable part for readers and recruiters -->

1. *Problem* — *what caused it* — *how I fixed it*
2. …
3. …

## What I learned

<!-- TODO: 4–5 bullet points -->

## Roadmap of the project

![Roadmap](images/roadmap.png)

---

[GitHub](https://github.com/ItsHaname) · [LinkedIn](https://www.linkedin.com/in/hanane-ait-bah-746ba5357/)
