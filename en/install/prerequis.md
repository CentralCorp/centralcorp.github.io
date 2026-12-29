---
title: Prerequisites and Azuriom dependencies
description: A simple list of the tools, hosting, and Azuriom plugins (API-Extender, Skin API, Skin3D Viewer) you need to install CentralCorp.
---

# Prerequisites (explained simply)

Before you begin, here is everything you need to have ready. **Don't worry**: you do not need to know how to code to set this up!

## 1. To prepare your Launcher (on your PC)

| Tool | What is it for? | Link |
|---|---|---|
| **GitHub Account** | Stores your project and **builds the launcher automatically** (free) | [Create a GitHub account](https://github.com/) |
| **Git** *(or GitHub Desktop)* | Lets you download and upload your changes | [Git](https://git-scm.com/downloads) / [GitHub Desktop](https://desktop.github.com/) |
| **Visual Studio Code** | Simple editor for updating 2–3 text files (name, logo, URL) | [Download VS Code](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** *(optional)* | Only useful if you want to test the launcher locally | [Download Node.js](https://nodejs.org/) |
| **Rust** *(optional)* | Not needed if you let GitHub build your launcher automatically | [Install Rust](https://rustup.rs/) |

## 2. For the standalone Panel (`centralpanel-v2`)

- Web hosting with **PHP 8.2+** (standard extensions are automatically checked by the Installer).
- An **SQLite database** *(works out of the box, zero setup)* **or MySQL / MariaDB** *(not required, but recommended for long-term production installations)*.
- A **domain name or subdomain with HTTPS** (e.g., `https://panel.yoursite.com`).
- **FTP/SFTP** access (e.g., FileZilla) or your web host's file manager.

::: info No more external FileManager plugin needed!
The file manager is now **built directly** into BOTH Panel v2 and the Azuriom Plugin.
:::

## 3. Required / recommended Azuriom plugins

### If you use the **Standalone Panel** with **Azuriom** or **Hybrid** authentication:

| Azuriom Plugin | Status | Purpose | Link |
|---|---|---|---|
| **API-Extender** | **Required** | Lets the Standalone Panel fetch your Azuriom players and roles | [Download API-Extender](https://market.azuriom.com/resources/167) |
| **Skin API** | **Recommended** | Lets players manage and display their skin/cape | [Download Skin API](https://market.azuriom.com/resources/18) |
| **Skin3D Viewer** | **Optional** | Displays animated 3D skins (compatible with Skin API) | [Download Skin3D Viewer](https://market.azuriom.com/resources/148) |

### If you use the **Azuriom Plugin** (`centralcorp-panel-plugin`):

- A working **Azuriom 1.1+** website over **HTTPS**.
- **`API-Extender` is NOT required** (the plugin talks to Azuriom directly).
- **`filemanager` is NOT required** (the file manager is built in!).
- **Skin API** ([link](https://market.azuriom.com/resources/18)) + **Skin3D Viewer** ([link](https://market.azuriom.com/resources/148)) are recommended if you use **Azuriom** or **Hybrid** mode.

## 4. Optional free services (depending on your needs)

- [Discord Developer Portal](https://discord.com/developers/applications) — to display the game in your players' Discord status (RPC).
- [CurseForge Developer Console](https://console.curseforge.com/) — to install mods and modpacks in 1 click.
- [Cloudflare Dashboard (R2)](https://dash.cloudflare.com/) — to host your files for free up to 10 GB without using your web host's bandwidth.
- [Azure / Entra ID Portal](https://portal.azure.com/) — only if you enable **Microsoft** or **Hybrid** login.

Continue to [Step 1: GitHub &amp; Fork](/en/install/step1).
