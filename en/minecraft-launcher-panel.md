---
title: "Standalone Panel vs Azuriom Plugin"
description: Compare CentralCorp Panel v2 (Laravel 11) and Azuriom Plugin v2.1 to choose the right backend for your Minecraft launcher.
---

# Standalone Panel & Azuriom Plugin

**CentralCorp** ships two compatible backends sharing the exact same launcher API and 5 languages (`FR`, `EN`, `ES`, `DE`, `RU`):

- **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** — standalone Laravel 11 panel deployed via [Installer](/en/install/step3).
- **[CentralCorp Panel Plugin](https://github.com/CentralCorp/centralcorp-panel-plugin)** — native **Azuriom 1.1+** plugin ([Azuriom Market](https://market.azuriom.com/resources/163)), **zero external API plugin required**.

## Full Comparison

| Feature | Panel v2 (`centralpanel-v2`) | Azuriom Plugin (`v2.1.x`) |
|---|---|---|
| Separate PHP hosting required | Yes (PHP 8.2+ subdomain) | No (runs inside Azuriom) |
| `API-extender` required | Only when linked to Azuriom | **No** (native Azuriom API) |
| Microsoft-only mode | ✅ Built-in players, roles &amp; Bearer API | ✅ Hybrid / Microsoft supported |
| Multi-instances &amp; isolated storage | ✅ | ✅ |
| Loaders: Vanilla, Forge, Fabric, LegacyFabric, NeoForge, Quilt | ✅ | ✅ |
| Min/Max RAM, Embedded Java, File verification, JVM args | ✅ | ✅ |
| File Manager &amp; Interactive `Ignore` Explorer | ✅ Built-in | ✅ Built-in (+ optional `filemanager`) |
| Optional Mods | ✅ | ✅ |
| CurseForge Manager (version picker, chunked modpacks, Murmur2) | ✅ | ✅ |
| Cloudflare R2 CDN (differential sync, parallel upload/prune) | ✅ | ✅ |
| UI Studio 1:1 (multilingual, presets, static pages) | ✅ | ✅ |
| Global vs Per-instance Maintenance &amp; Whitelist | ✅ Separated menus | ✅ |
| Discord Rich Presence (global &amp; per-instance) | ✅ | ✅ |
| Anonymized Player Logs (`CC-XXXX-XXXX`) | ✅ | ✅ |
| RBAC (panel roles &amp; permissions) | ✅ Panel only | Managed by Azuriom |
| Panel 2FA (TOTP QR code + recovery codes + forced 2FA) | ✅ Panel only | Managed by Azuriom |
| Admin Audit Logs (click-to-reveal IP + auto-purge) | ✅ Panel only | Managed by Azuriom |
| Built-in News module | ✅ Panel only | Native Azuriom posts |
| Full config Export / Import | ✅ | ✅ |

![CentralCorp Panel v2 Dashboard](/img/v2/panel-dashboard.png)

## Clear Separation of Global vs Per-Instance Menus (Panel v2)

- **Launcher & Content**: **Instances** (*Instances, Loader, Optional Mods, Ignore, Whitelist, Maintenance*), **CurseForge**, **File Manager** (standalone), **Interface** (*UI Studio, Backgrounds, News*).
- **Players & Game**: **Server & Config** (*General, Server, Discord RPC, Global Maintenance*), **CDN (R2)** (standalone), **Players** (*Players, Roles*).
- **Administration** *(Panel only)*: **Access Control** (*Users, Panel Roles*), **Logs & Support** (*Audit Logs, Player Logs*), **System** (*Config &amp; Export/Import, Updates &amp; Cache*).
