---
layout: home
title: CentralCorp — Tauri v2 Minecraft Launcher, Web Panel & Azuriom Plugin
titleTemplate: false
description: Build, customize, and manage your multi-instance Minecraft launcher with Tauri v2 + Rust, Azuriom/Microsoft/Hybrid authentication, Auth-Guard, UI Studio, CurseForge, and Cloudflare R2 CDN.

hero:
  name: CentralCorp
  text: Your launcher. Your panel. Your security.
  tagline: A complete, beginner-friendly Minecraft ecosystem managed from a free self-hosted web panel or directly from the Azuriom plugin.
  actions:
    - theme: brand
      text: Start Installing
      link: /en/install/prerequis
    - theme: alt
      text: See the Launcher
      link: /en/preview
    - theme: alt
      text: Panel vs Plugin
      link: /en/minecraft-launcher-panel

features:
  - title: Fast Launcher (Tauri v2 + Rust)
    details: Multi-instance support, Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge & Quilt, automatic Java, and auto-updates on Windows, Linux, and macOS.
    link: /en/preview
    linkText: View Preview
  - title: UI Studio (no coding needed)
    details: Edit every screen, button, icon, color, font, and language with your mouse—just like Canva—with an accurate 1:1 live preview.
    link: /en/features/ui-studio
    linkText: Explore UI Studio
  - title: Auth-Guard (anti-bypass)
    details: Block fake launchers and username spoofing with single-use cryptographic tickets between your panel, launcher, and Minecraft server.
    link: /en/features/auth-guard
    linkText: Set Up Auth-Guard
  - title: CurseForge & Cloudflare R2 CDN
    details: Install mods and modpacks in a few clicks and host files for free up to 10 GB on R2 to protect your web hosting bandwidth.
    link: /en/features/cdn-r2
    linkText: Set Up R2 & CurseForge
---

## The CentralCorp ecosystem at a glance

CentralCorp brings together **6 simple building blocks** that work seamlessly to give you a ready-to-use Minecraft launcher:

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/en/preview">
    <img src="/img/v2/en/launcher-home.webp" alt="CentralCorp Launcher home screen">
    <span><strong>CentralCorp Launcher</strong><small>Lightweight app for Windows, Linux, and macOS (x64 &amp; ARM64), 100% customizable.</small></span>
  </a>
  <a class="ecosystem-card" href="/en/minecraft-launcher-panel">
    <img src="/img/v2/en/panel-dashboard.webp" alt="CentralCorp Panel v2 dashboard">
    <span><strong>Panel v2 &amp; Azuriom Plugin</strong><small>Built-in file manager, instances, loaders, whitelist, maintenance, CurseForge, R2, and logs.</small></span>
  </a>
  <a class="ecosystem-card" href="/en/features/ui-studio">
    <img src="/img/v2/en/panel-ui-studio.webp" alt="CentralCorp UI Studio">
    <span><strong>1:1 UI Studio</strong><small>Canva-style visual editor with live preview, 5 languages, and theme export/import.</small></span>
  </a>
  <a class="ecosystem-card" href="/en/features/auth-guard">
    <img src="/img/v2/en/panel-auth-guard.webp" alt="CentralCorp Auth-Guard">
    <span><strong>CentralCorp Auth-Guard</strong><small>Server protection for Fabric, NeoForge, Forge (1.7.10 to 1.21.8), Velocity, Paper, and BungeeCord.</small></span>
  </a>
</div>

## Two ways to install the admin side

| Feature | Standalone Panel (`centralpanel-v2`) | Azuriom Plugin (`centralcorp-panel-plugin`) |
|---|---|---|
| Separate hosting required | Yes (PHP 8.2+) | No (runs directly inside your Azuriom 1.1+ site) |
| **API-Extender** plugin required? | **Yes** *(only for Azuriom / Hybrid mode)* | **No** (built in natively) |
| External **FileManager** plugin required? | **No** (built in!) | **No** (built in!) |
| **Skin API** (+ optional **Skin3D Viewer**) | Recommended *(for Azuriom / Hybrid)* | Recommended *(for Azuriom / Hybrid)* |
| Multi-instance, Loaders, Mods, CurseForge, R2 | ✅ Identical | ✅ Identical |
| 1:1 UI Studio, Whitelist & Maintenance (with Microsoft players) | ✅ Identical | ✅ Identical |
| **Auth-Guard** (`Strict` mode by default) | ✅ Identical | ✅ Identical |
| RBAC, TOTP 2FA, Audit Logs & News | ✅ Included in the panel | Handled natively by Azuriom |

[See the detailed comparison and recommended Azuriom plugins](/en/minecraft-launcher-panel).

## Recommended beginner roadmap (step by step)

1. [Prerequisites and Azuriom dependencies](/en/install/prerequis) — Everything you need before getting started.
2. [Step 1: Create your GitHub account and copy (fork)](/en/install/step1).
3. [Step 2: Customize your Launcher's name and logo](/en/install/step2).
4. [Step 3: Install the Panel or the Azuriom Plugin](/en/install/step3).
5. [Step 4: Set up your server, mods, whitelist, and maintenance](/en/install/step4).
6. [Step 5: Run the automatic build](/en/install/step5).

## Feature guides

- [UI Studio (customize the interface without coding)](/en/features/ui-studio)
- [CurseForge (1-click mods and modpacks)](/en/features/curseforge)
- [Cloudflare R2 CDN (fast, free downloads)](/en/features/cdn-r2)
- [Auth, Roles, 2FA, Maintenance & Anonymized Logs](/en/features/auth-and-security)
- [Auth-Guard (block fake launchers and username spoofing)](/en/features/auth-guard)
- [Discord Rich Presence (player Discord status)](/en/features/discord-rpc)

## Official resources

- **Launcher**: [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher)
- **Standalone Panel**: [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2)
- **Azuriom Plugin** *(private, €3.99)*: [Azuriom Market](https://market.azuriom.com/resources/163)
- **Auth-Guard (server mods & plugins)**: [CentralCorp/centralcorp-auth-guard](https://github.com/CentralCorp/centralcorp-auth-guard)
- **Automatic Installer**: [Installer Releases](https://github.com/CentralCorp/Installer/releases/latest)
- **Rust Core**: [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core)
- **Discord Support**: [Join the CentralCorp Discord](https://discord.gg/VCmNXHvf77)
