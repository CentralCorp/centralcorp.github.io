---
title: Prerequisites to Install CentralCorp
description: Tools and hosting needed for the Tauri v2 launcher, Laravel 11 panel, or Azuriom plugin.
---

# Prerequisites

| Tool | Purpose | Link |
|---|---|---|
| **Git** | Version control &amp; fork | [Download Git](https://git-scm.com/downloads) |
| **GitHub Desktop** *(optional)* | Git GUI | [Download](https://desktop.github.com/) |
| **Visual Studio Code** | Edit config JSON files | [Download VS Code](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** | Utility scripts &amp; preview | [Download Node.js](https://nodejs.org/) |
| **Rust (`rustup`)** *(optional locally)* | Only needed for local builds (GitHub Actions builds all 3 OSes) | [Install Rust](https://rustup.rs/) |

- **Standalone Panel (`centralpanel-v2`)**: PHP 8.2+, MySQL/MariaDB, HTTPS domain/subdomain.
- **Azuriom Plugin (`centralcorp-panel-plugin`)**: Azuriom 1.1+ over HTTPS (optional: `filemanager`, `skin-api`).
- **External developer portals (free)**: [Discord Developer Portal](https://discord.com/developers/applications) · [CurseForge Developer Console](https://console.curseforge.com/) · [Cloudflare R2](https://dash.cloudflare.com/) · [Microsoft Azure / Entra ID](https://portal.azure.com/).

Next: [Step 1 — GitHub &amp; Fork](/en/install/step1).
