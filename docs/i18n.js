// FR / EN language switch. The pages are written in English; this swaps text to French.
(function () {
  var FR = {
    "Mandatory": "Obligatoire",
    "System administration project": "Projet d'administration système",
    "Building a secure Linux server from scratch": "Construire un serveur Linux sécurisé à partir de zéro",
    "I set up a Rocky Linux server with no graphical interface and one open port, then hardened it step by step: encryption, access control, firewall, SSH, sudo and monitoring.":
      "J'ai installé un serveur Rocky Linux sans interface graphique et avec un seul port ouvert, puis je l'ai sécurisé étape par étape : chiffrement, contrôle d'accès, pare-feu, SSH, sudo et monitoring.",
    "mandatory steps": "étapes obligatoires",
    "bonus steps": "étapes bonus",
    "open port (4242)": "port ouvert (4242)",
    "graphical interface": "interface graphique",
    "How the server is built, and the order I followed.": "Comment le serveur est construit, et l'ordre que j'ai suivi.",
    "Open full size": "Ouvrir en taille réelle",
    "Server architecture": "Architecture du serveur",
    "The server at a glance": "Le serveur en un coup d'œil",
    "Project roadmap": "Parcours du projet",
    "Mandatory part": "Partie obligatoire",
    "Eight steps to build and lock down the machine.": "Huit étapes pour construire et verrouiller la machine.",
    "To do": "À faire",
    "VM & installation": "VM et installation",
    "Rocky Linux in VirtualBox, LUKS encryption and LVM partitions.": "Rocky Linux dans VirtualBox, chiffrement LUKS et partitions LVM.",
    "Read more →": "Lire la suite →",
    "Users & groups": "Utilisateurs et groupes",
    "Hostname, a user named after my login, groups user42 and sudo.": "Nom d'hôte, un utilisateur à mon login, groupes user42 et sudo.",
    "Strict sudo": "sudo strict",
    "Limited tries, custom message, full input/output logging, TTY.": "Essais limités, message personnalisé, journalisation complète des entrées/sorties, TTY.",
    "Password policy": "Politique de mots de passe",
    "Expiry rules and complexity enforced by PAM.": "Règles d'expiration et complexité imposées par PAM.",
    "SSH & SELinux": "SSH et SELinux",
    "SSH on port 4242, no root login, SELinux kept Enforcing.": "SSH sur le port 4242, connexion root interdite, SELinux laissé en Enforcing.",
    "Firewall": "Pare-feu",
    "firewalld with a default-deny zone: only 4242 open.": "firewalld avec une zone qui bloque tout par défaut : seul le 4242 est ouvert.",
    "A bash script broadcast to every terminal every 10 minutes.": "Un script bash affiché sur tous les terminaux toutes les 10 minutes.",
    "Submission": "Remise",
    "SHA-1 signature of the virtual disk, README and defense.": "Signature SHA-1 du disque virtuel, README et soutenance.",
    "Bonus part": "Partie bonus",
    "Only graded if the mandatory part is perfect.": "Évaluée seulement si la partie obligatoire est parfaite.",
    "Detailed LVM layout with /srv, /var/log and sized volumes.": "Découpage LVM détaillé avec /srv, /var/log et des volumes dimensionnés.",
    "A WordPress site on lighttpd, PHP-FPM and MariaDB.": "Un site WordPress sur lighttpd, PHP-FPM et MariaDB.",
    "My service of choice: banning IPs that brute-force SSH.": "Mon service au choix : bannir les IP qui attaquent SSH par force brute.",
    "Page views": "Nombre de vues",
    "Source": "Code source",
    "← All steps": "← Toutes les étapes",
    "Key concepts": "Notions clés",
    "What I did and why": "Ce que j'ai fait et pourquoi",
    "Problems I ran into": "Problèmes rencontrés",
    "Proof": "Preuves",
    "Explain your choices in your own words.": "Explique tes choix avec tes propres mots.",
    "The problem, the cause, and how you fixed it.": "Le problème, sa cause, et comment tu l'as résolu.",
    "Add a screenshot:": "Ajoute une capture d'écran :",
    "← Back": "← Retour",
    "Back →": "Retour →",
    "Home": "Accueil",
    "Next →": "Suivant →",
    "← Previous": "← Précédent",
    "Hypervisor, VDI disk, NAT": "Hyperviseur, disque VDI, NAT",
    "GPT, /boot in clear, LUKS container": "GPT, /boot en clair, conteneur LUKS",
    "LVM volume group and logical volumes, XFS": "Groupe de volumes LVM et volumes logiques, XFS",
    "Hostname login42": "Nom d'hôte login42",
    "Groups user42, sudo, wheel": "Groupes user42, sudo, wheel",
    "sudoers.d and visudo": "sudoers.d et visudo",
    "Logs in /var/log/sudo": "Journaux dans /var/log/sudo",
    "login.defs and chage": "login.defs et chage",
    "pam_pwquality rules": "Règles pam_pwquality",
    "Root included": "Root compris",
    "sshd configuration": "Configuration de sshd",
    "SELinux port labelling": "Étiquetage des ports SELinux",
    "Port forwarding from the host": "Redirection de port depuis l'hôte",
    "Runtime vs permanent": "Runtime ou permanent",
    "Where each value comes from": "D'où vient chaque valeur",
    "Hashing and integrity": "Hachage et intégrité",
    "Snapshots and clones": "Snapshots et clones",
    "Defense checklist": "Checklist de soutenance",
    "Why each partition": "Pourquoi chaque partition",
    "Choosing sizes on a 20 GB disk": "Choisir les tailles sur un disque de 20 Go",
    "Single LUKS layer": "Une seule couche LUKS",
    "HTTP and FastCGI": "HTTP et FastCGI",
    "MariaDB database and user": "Base et utilisateur MariaDB",
    "SELinux labels for the web": "Étiquettes SELinux pour le web",
    "Jails, filters, actions": "Jails, filtres, actions",
    "Integration with firewalld": "Intégration avec firewalld",
    "Why this service": "Pourquoi ce service",
    "On this page": "Sur cette page",
    "Practice": "En pratique",
    "What I actually did on my VM, with screenshots.": "Ce que j'ai vraiment fait sur ma VM, avec des captures d'écran."
  };

  function fr(text) {
    if (FR[text]) return FR[text];
    var m = text.match(/^Step (\d+)$/);
    if (m) return "Étape " + m[1];
    m = text.match(/^Screenshot (\d+)$/);
    return m ? "Capture " + m[1] : null;
  }

  var originals = [];   // [node, kind, englishValue]
  var titleEn = document.title;

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var key = n.nodeValue.trim();
      if (key && fr(key)) originals.push([n, "text", n.nodeValue]);
    }
    document.querySelectorAll("[alt],[title]").forEach(function (el) {
      ["alt", "title"].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && fr(v)) originals.push([el, a, v]);
      });
    });
  }

  function apply(lang) {
    originals.forEach(function (o) {
      var en = o[2], val = en;
      if (lang === "fr") {
        var key = en.trim();
        val = en.replace(key, fr(key));
      }
      if (o[1] === "text") o[0].nodeValue = val; else o[0].setAttribute(o[1], val);
    });
    var parts = titleEn.split(" · ");
    if (lang === "fr" && fr(parts[0])) parts[0] = fr(parts[0]);
    document.title = parts.join(" · ");
    document.documentElement.lang = lang;
    var btn = document.querySelector(".lang");
    if (btn) {
      btn.textContent = lang === "fr" ? "EN" : "FR";
      btn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    }
  }

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");

  collect();
  apply(lang);

  var btn = document.querySelector(".lang");
  if (btn) btn.addEventListener("click", function () {
    lang = lang === "fr" ? "en" : "fr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    apply(lang);
  });
})();
