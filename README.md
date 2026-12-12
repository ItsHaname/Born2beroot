<div align="center">

# 🛡️ Born2beroot

### Building a secure Linux server from scratch

*A Rocky Linux server with no graphical interface and a single open port,<br>hardened step by step, and everything I broke, fixed and understood along the way.*

<br>

[![Read the guide](https://img.shields.io/badge/📖_Read_the_guide-itshaname.github.io-0f172a?style=for-the-badge)](https://itshaname.github.io/Born2beroot/)

![Rocky Linux](https://img.shields.io/badge/Rocky_Linux-10-10B981?style=flat-square&logo=rockylinux&logoColor=white)
![VirtualBox](https://img.shields.io/badge/VirtualBox-VM-183A61?style=flat-square&logo=virtualbox&logoColor=white)
![SELinux](https://img.shields.io/badge/SELinux-Enforcing-c2410c?style=flat-square)
![SSH](https://img.shields.io/badge/SSH-port_4242-7c3aed?style=flat-square&logo=openssh&logoColor=white)
![Languages](https://img.shields.io/badge/🌍-EN_%7C_FR-2563eb?style=flat-square)
![1337](https://img.shields.io/badge/1337-42_Network-000000?style=flat-square&logo=42&logoColor=white)

</div>

---

## ✨ What this is

Born2beroot is the system administration project of the 42 curriculum: set up a virtual server, then lock it down. Instead of just doing it, I wrote a **bilingual guide (English / French)** while I worked. Each step has:

- 🧠 **Theory**: what the tool really does under the hood, with diagrams
- 🖥️ **Practice**: the exact commands I ran, with screenshots from my VM
- 💥 **Mistakes**: the errors I hit and how I fixed them
- ✅ **Checks**: how to prove it works during the defense

<div align="center">

<img width="1351" alt="Home page of the guide" src="https://github.com/user-attachments/assets/08690ce1-5c85-4666-9a07-6cc90b072cd7" />

</div>

## 🗺️ The roadmap

| | Step | What it covers | |
|:-:|---|---|:-:|
| 💽 | [**VM & installation**](https://itshaname.github.io/Born2beroot/steps/01-install.html) | Rocky Linux in VirtualBox, LUKS encryption and LVM partitions | ✅ |
| 👥 | [**Users & groups**](https://itshaname.github.io/Born2beroot/steps/02-users.html) | Hostname, a user named after my login, groups `user42` and `sudo` | ✅ |
| 🔐 | [**Strict sudo**](https://itshaname.github.io/Born2beroot/steps/03-sudo.html) | Limited tries, custom message, full input/output logging, TTY | ✅ |
| 🔑 | [**Password policy**](https://itshaname.github.io/Born2beroot/steps/04-passwords.html) | Expiry rules and complexity enforced by PAM | ✅ |
| 🛰️ | [**SSH & SELinux**](https://itshaname.github.io/Born2beroot/steps/05-ssh.html) | SSH on port 4242, no root login, SELinux kept Enforcing | ✅ |
| 🧱 | [**Firewall**](https://itshaname.github.io/Born2beroot/steps/06-firewall.html) | `firewalld` with a default-deny zone: only 4242 open | ✅ |
| 📊 | [**Monitoring**](https://itshaname.github.io/Born2beroot/steps/07-monitoring.html) | A bash script broadcast to every terminal every 10 minutes | 🚧 |
| 📦 | [**Submission**](https://itshaname.github.io/Born2beroot/steps/08-submission.html) | SHA-1 signature of the virtual disk, README and defense | 🚧 |

<details>
<summary><b>⭐ Bonus part</b></summary>
<br>

| | Bonus | What it covers | |
|:-:|---|---|:-:|
| 🗂️ | [**Partitions**](https://itshaname.github.io/Born2beroot/steps/b1-partitions.html) | Detailed LVM layout with `/srv`, `/var/log` and sized volumes | 🚧 |
| 🌐 | [**WordPress**](https://itshaname.github.io/Born2beroot/steps/b2-wordpress.html) | A WordPress site on lighttpd, PHP-FPM and MariaDB | 🚧 |
| 🚫 | [**fail2ban**](https://itshaname.github.io/Born2beroot/steps/b3-fail2ban.html) | Banning IPs that brute-force SSH | 🚧 |

</details>

> 🧰 **Survival kit**: how to [work on the VM from VS Code](https://itshaname.github.io/Born2beroot/tips.html) over SSH, and when you will have to switch back to the VirtualBox window.

## 🏗️ The server at a glance

<div align="center">

<img src="docs/images/architecture.png" alt="Server architecture" width="85%">

</div>

<details>
<summary><b>🧭 Project roadmap</b></summary>
<br>
<div align="center">
<img src="docs/images/roadmap.png" alt="Project roadmap" width="85%">
</div>
</details>

<div align="center">

<img width="1018" alt="A step page of the guide" src="https://github.com/user-attachments/assets/a9e187d6-776a-4a31-9911-8a97d4570b7b" />

</div>

## 📁 Inside the repo

```
docs/
├── index.html      home page: roadmap, architecture, all steps
├── tips.html       Survival kit: VS Code over SSH
├── steps/          one page per step, theory + practice
├── images/         screenshots from my VM and diagrams, one folder per step
├── style.css       the whole design, no framework
└── i18n.js         the EN / FR switch
```

Plain HTML and CSS, no build step, served by GitHub Pages from `docs/`.

---

<div align="center">

Made with ☕ and a lot of `sudo` by **Hanane AIT BAH** · `haait-ba`<br>
1337 Coding School · 42 Network

[![GitHub](https://img.shields.io/badge/GitHub-ItsHaname-181717?style=flat-square&logo=github)](https://github.com/ItsHaname)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hanane_AIT_BAH-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hanane-ait-bah-746ba5357/)

*If this guide helped you, a ⭐ makes my day.*

</div>
