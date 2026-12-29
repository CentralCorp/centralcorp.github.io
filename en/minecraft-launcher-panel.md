---
title: "Standalone Panel vs Azuriom Plugin: which one should you pick?"
description: Compare CentralCorp Panel v2 and the Azuriom plugin in detail (built-in file manager, Azuriom dependencies, Whitelist, Maintenance, Auth-Guard, and 1:1 feature parity).
---

# Standalone Panel vs Azuriom Plugin

**CentralCorp** gives you the exact same launcher management tools in two formats:

- **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** — a **free, standalone** admin website you install on your own hosting (using the [Automatic Installer](/en/install/step3)).
- **CentralCorp Panel Plugin** — a **private, paid (€3.99)** plugin that integrates directly into your **Azuriom 1.1+** website, available exclusively on the [Azuriom Market](https://market.azuriom.com/resources/163).

Both now offer **the exact same layout, wording, translations (FR, EN, ES, DE, RU)**, and a **built-in file manager** (you **no longer need** to install an external `filemanager` plugin!).

![CentralCorp Panel v2 dashboard](/img/v2/en/panel-dashboard.webp)

## Full comparison table

| Feature | Panel v2 (`centralpanel-v2`) | Azuriom Plugin (`v2.1.32+`) |
|---|---|---|
| Separate web hosting required | Yes (PHP 8.2+ or subdomain) | No (installed inside Azuriom) |
| **External `filemanager` plugin required** | **No (built in)** | **No (built in)** |
| **`API-Extender` plugin required** | **Yes** *(only for Azuriom / Hybrid mode)* | **No** (native Azuriom API) |
| **Skin API / Skin3D Viewer** | Recommended *(for Azuriom / Hybrid)* | Recommended *(for Azuriom / Hybrid)* |
| Microsoft-only authentication | ✅ Built-in accounts, roles & API | ✅ Compatible |
| Azuriom or Hybrid authentication | ✅ (with `API-Extender`) | ✅ (native, no API plugin needed) |
| Isolated multi-instances | ✅ | ✅ |
| Loaders: Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge, Quilt | ✅ | ✅ |
| File manager + `Ignore` browser | ✅ Built in | ✅ Built in |
| **Whitelist** (global / instance, manual add, **Microsoft players**, roles) | ✅ | ✅ *(identical, with native Azuriom users/roles)* |
| **Global & per-instance Maintenance** (with selectable **Microsoft players**) | ✅ | ✅ *(identical, with native Azuriom users/roles)* |
| **Auth-Guard** (**`Strict`** mode by default, Ed25519 keys, server tokens) | ✅ | ✅ |
| **CurseForge** (mods, modpacks, version picker, Murmur2 reconciliation) | ✅ | ✅ |
| **Cloudflare R2 CDN** (differential sync & purge with live progress) | ✅ | ✅ |
| **1:1 UI Studio** (no coding, 5 languages, JSON presets, static pages) | ✅ | ✅ |
| **Discord Rich Presence** (global & per-instance) | ✅ | ✅ |
| **Anonymized player crash logs** (`CC-XXXX-XXXX`) | ✅ | ✅ |
| **RBAC** (panel roles/permissions) | ✅ Panel exclusive | Handled by Azuriom |
| **Google/Microsoft Auth 2FA** (QR code) | ✅ Panel exclusive | Handled by Azuriom |
| **Admin audit logs** (masked IP + auto-purge) | ✅ Panel exclusive | Handled by Azuriom |
| **Built-in news** | ✅ Panel exclusive | Native Azuriom articles |

## Azuriom plugins to know (depending on your choice)

| Azuriom Plugin | Official Link | Purpose | Required? |
|---|---|---|---|
| **CentralCorp Panel Plugin** *(€3.99)* | [Azuriom Market #163](https://market.azuriom.com/resources/163) | Integrates the entire panel directly inside Azuriom | Only if you choose the **Plugin** |
| **API-Extender** | [Azuriom Market #167](https://market.azuriom.com/resources/167) | Lets the **Standalone Panel** read Azuriom accounts, roles, and usernames | **Yes** for the **Standalone Panel** in **Azuriom** or **Hybrid** mode. *Not needed for the Plugin.* |
| **Skin API** | [Azuriom Market #18](https://market.azuriom.com/resources/18) | Lets players change and display their Minecraft skin/cape | **Recommended** in **Azuriom** or **Hybrid** mode (both panel and plugin) |
| **Skin3D Viewer** | [Azuriom Market #148](https://market.azuriom.com/resources/148) | Adds an animated 3D skin preview compatible with Skin API | **Optional** (recommended alongside Skin API) |
| ~~`filemanager`~~ | *(no longer needed)* | Replaced by the **built-in** file manager | **No — no longer required!** |

## Which one should you choose?

- **Already have an Azuriom website and want everything in one place?** → Choose the **Azuriom Plugin** (no need for API-Extender or separate hosting).
- **Not using Azuriom (Microsoft-only mode)**, or prefer a separate panel with **RBAC**, **dedicated 2FA**, and **audit logs**? → Choose the **standalone Panel v2**.

Continue to [Prerequisites and detailed dependencies](/en/install/prerequis).
