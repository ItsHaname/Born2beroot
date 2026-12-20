*This project has been created as part of the 42 curriculum by haait-ba.*

<h1 align="center">Born2beroot</h1>
<p align="center"><b>Building a secure Linux server from scratch: Rocky Linux, LUKS, LVM, SELinux, firewalld.</b></p>

<p align="center">
  <a href="https://itshaname.github.io/Born2beroot/"><b>📖 Read the full write-up</b></a> ·
  <a href="https://itshaname.github.io/Born2beroot/steps/01-install.html">Step 1</a> ·
  <a href="#resources">Resources</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Rocky_Linux-10.3-10B981?logo=rockylinux&logoColor=white" alt="Rocky Linux 10.3">
  <img src="https://img.shields.io/badge/VirtualBox-hypervisor-183A61?logo=virtualbox&logoColor=white" alt="VirtualBox">
  <img src="https://img.shields.io/badge/SELinux-enforcing-B91C1C" alt="SELinux enforcing">
  <img src="https://img.shields.io/badge/disk-LUKS_+_LVM-7C3AED" alt="LUKS + LVM">
  <img src="https://img.shields.io/badge/bonus-done-F59E0B" alt="Bonus">
</p>

<p align="center">
  <img width="1351" alt="Born2beroot website, home page" src="https://github.com/user-attachments/assets/08690ce1-5c85-4666-9a07-6cc90b072cd7" />
</p>

## Description

Born2beroot is a system administration project: set up a headless Linux server in a virtual machine,
following strict security rules. No graphical interface; one door in (SSH on port 4242).

| Area | What I set up |
|---|---|
| Disk | GPT · encrypted **LUKS** container · **LVM** group `LVMGroup` with 7 logical volumes (bonus layout) |
| Users | hostname `haait-ba42` · user `haait-ba` in groups `sudo` and `user42` · root login over SSH refused |
| sudo | 3 tries, custom error message, every command logged (input + output), TTY required, restricted `secure_path` |
| Passwords | expire after 30 days, min 2 days between changes, 7-day warning, 10+ characters with upper/lower/digit |
| Network | SSH on **4242** · HTTP on **80** (bonus) · **firewalld** default deny · **SELinux** enforcing |
| Monitoring | `monitoring.sh` broadcast to every terminal with `wall`, every 10 minutes via `cron` |
| Bonus | LUKS + LVM partition layout · WordPress on lighttpd + PHP-FPM + MariaDB · fail2ban on SSH |

<p align="center">
  <img width="1018" alt="Architecture" src="https://github.com/user-attachments/assets/a9e187d6-776a-4a31-9911-8a97d4570b7b" />
</p>

## The write-up

Every step has its own page: the theory (why), then **Practice** (what I actually did, screenshot by screenshot, with my mistakes and how I fixed them).

| # | Step | What it covers |
|---|---|---|
| 1 | [VM & installation](https://itshaname.github.io/Born2beroot/steps/01-install.html) | virtualization, boot chain, GPT, LUKS, LVM, XFS, Anaconda |
| 2 | [Users & groups](https://itshaname.github.io/Born2beroot/steps/02-users.html) | hostname, UID/GID, passwd/shadow, groups |
| 3 | [Strict sudo](https://itshaname.github.io/Born2beroot/steps/03-sudo.html) | sudoers, visudo, logging, TTY |
| 4 | [Password policy](https://itshaname.github.io/Born2beroot/steps/04-passwords.html) | login.defs, chage, PAM, pwquality |
| 5 | [SSH & SELinux](https://itshaname.github.io/Born2beroot/steps/05-ssh.html) | sshd, port 4242, SELinux labels |
| 6 | [Firewall](https://itshaname.github.io/Born2beroot/steps/06-firewall.html) | netfilter, nftables, firewalld zones |
| 7 | [Monitoring](https://itshaname.github.io/Born2beroot/steps/07-monitoring.html) | /proc, bash, wall, cron |
| 8 | [Submission](https://itshaname.github.io/Born2beroot/steps/08-submission.html) | SHA-1 signature, snapshots, clones |
| B | [Bonus](https://itshaname.github.io/Born2beroot/index.html#bonus) | partitions, WordPress stack, fail2ban |

## Instructions

The machine itself is not in this repository: only `signature.txt` (the SHA-1 of the `.vdi` disk) is handed in.
To rebuild it, follow the steps of the write-up in order.

**Check the signature (VM powered off):**

```bash
sha1sum Born2BeRoot_Rocky.vdi   # must match signature.txt
```

**VirtualBox port forwarding (NAT):**

| Rule | Host | Guest |
|---|---|---|
| ssh | 127.0.0.1:2222 | 4242 |
| http | 127.0.0.1:8081 | 80 |

**Run it:** boot the VM, type the LUKS passphrase, then from the host:

```bash
ssh haait-ba@localhost -p 2222   # SSH
# browser: http://localhost:8081  # WordPress (bonus)
```

**Check the result inside the VM:**

```bash
lsblk                                  # LUKS + LVMGroup layout
hostnamectl                            # haait-ba42
sudo ss -tlnp                          # sshd 4242, lighttpd 80, mariadb 127.0.0.1:3306
sudo firewall-cmd --list-all           # ports: 4242/tcp 80/tcp
getenforce                             # Enforcing
sudo fail2ban-client status sshd       # bonus: the SSH jail
```

## Project description

### Choice of operating system: Rocky Linux

Rocky Linux is a free rebuild of RHEL, the most used Linux in companies. Choosing it means working with the production tools: `dnf`, SELinux, firewalld, Anaconda and XFS.

| | Advantages | Disadvantages |
|---|---|---|
| **Rocky Linux** | enterprise-grade, long support, SELinux and firewalld by default, same skills as RHEL servers | harder to start with, fewer packages (EPEL needed for lighttpd and fail2ban), SELinux can block things silently |
| **Debian** | simple, huge package base, large community, recommended for beginners | AppArmor and UFW are less used in enterprise environments, slower release cycle for some tools |

### Main design choices

**Partitioning.** Each fast-growing area (`/var`, `/var/log`, `/tmp`, `/home`, `/srv`) has its own volume, so one full volume cannot fill `/`. Everything except `/boot` is inside one LUKS container, with one passphrase. XFS can grow but never shrink, so sizes start modest and can be extended with `lvextend -r`.

**Security policies.** Least privilege (sudo per command, logged, 3 tries, TTY required), strong password policy (30-day expiry, 10+ characters, pwquality), root login over SSH refused, defence in depth (firewalld + SELinux enforcing + fail2ban), and a minimal install for a small attack surface.

**User management.** One user `haait-ba` in the groups `sudo` and `user42`, as the subject asks; root keeps its own strong password but cannot log in over SSH.

**Services installed.** `sshd` on port 4242, `firewalld`, `crond` for `monitoring.sh`; for the bonus, `lighttpd`, `php-fpm`, `mariadb` (listening on 127.0.0.1 only) and `fail2ban`.

**Service of choice: fail2ban.** SSH is the only door into the server and accepts passwords; nothing limits the number of login attempts. fail2ban reads the SSH logs in the systemd journal and, after 3 failures in 10 minutes from one IP, asks firewalld to block that IP on port 4242 for 10 minutes. It stops brute-force attacks.

### Comparisons

| | | |
|---|---|---|
| **Debian vs Rocky** | Debian: community, `apt`, AppArmor, UFW, simpler to start | Rocky: RHEL-compatible, `dnf`, SELinux, firewalld, closer to enterprise servers |
| **AppArmor vs SELinux** | AppArmor: rules per program **path**, easy to read | SELinux: **labels** on every file, process and port, finer and stricter, harder to learn |
| **UFW vs firewalld** | UFW: simple front-end for one set of rules | firewalld: **zones**, services, runtime vs permanent config, changes without cutting connections |
| **VirtualBox vs UTM** | VirtualBox: x86 hypervisor for Linux/Windows/Intel Mac | UTM: QEMU-based, built for Apple Silicon Macs, can emulate other architectures |

## What I learned

- How a machine boots, link by link: BIOS → GRUB → kernel + initramfs → LUKS → LVM → systemd.
- Reading the installer carefully: an unticked box (wheel), a comma instead of a dot, an underscore in a hostname.
- Debugging from the outside: `VBoxManage`, `VBox.log` and a VM screenshot found why my first reboot froze on a grey screen.

## Resources

- Subject: *Born2beroot* v5.2, 42 Network
- [Rocky Linux documentation](https://docs.rockylinux.org/) · [RHEL 10 documentation](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10)
- `man` pages: `sudoers`, `pwquality.conf`, `chage`, `sshd_config`, `firewall-cmd`, `semanage`, `crontab`, `wall`
- [cryptsetup / LUKS](https://gitlab.com/cryptsetup/cryptsetup) · [LVM HOWTO](https://tldp.org/HOWTO/LVM-HOWTO/)
- [lighttpd documentation](https://redmine.lighttpd.net/projects/lighttpd/wiki) · [PHP-FPM](https://www.php.net/manual/en/install.fpm.php) · [MariaDB Knowledge Base](https://mariadb.com/kb/en/) · [WordPress installation](https://developer.wordpress.org/advanced-administration/before-install/howto-install/)
- [fail2ban](https://github.com/fail2ban/fail2ban) and `man jail.conf`

**AI usage.** I used Claude (Anthropic) as a tutor: to explain concepts step by step, review my installer screens and terminal screenshots before validating them, explain the WordPress stack (lighttpd, PHP-FPM, MariaDB) and fail2ban, and help write and design the documentation site. Every command was typed and every choice was checked by me on my own VM; the configurations and the monitoring script are my own work.

---

<p align="center">Hanane AIT BAH · <a href="https://github.com/ItsHaname">@ItsHaname</a> · 1337 Coding School (42 Network)</p>
