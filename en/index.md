---
layout: home
title: CentralCorp — Tauri v2 Minecraft Launcher, Web Panel & Azuriom Plugin
titleTemplate: false
description: Build, customize, and manage a multi-instance Minecraft launcher powered by Tauri v2 + Rust, Azuriom/Microsoft/Hybrid authentication, UI Studio, CurseForge, and Cloudflare R2 CDN.

hero:
  name: CentralCorp
  text: Your launcher. Your panel. Your infrastructure.
  tagline: A complete Tauri v2 + Rust Minecraft ecosystem managed from a self-hosted web panel or directly inside the Azuriom plugin.
  actions:
    - theme: brand
      text: Install CentralCorp
      link: /en/install/prerequis
    - theme: alt
      text: Launcher Preview
      link: /en/preview
    - theme: alt
      text: Panel vs Plugin
      link: /en/minecraft-launcher-panel

features:
  - title: Tauri v2 + Rust Launcher
    details: Fast and lightweight, multi-instance, Vanilla, Forge, Fabric, LegacyFabric, NeoForge & Quilt, embedded Java, and cross-OS auto-updates.
    link: /en/preview
    linkText: View preview
  - title: Azuriom, Microsoft & Hybrid Auth
    details: Pick Azuriom, Microsoft (Entra ID), or Hybrid mode. Whitelist plus Global and per-instance maintenance included.
    link: /en/features/auth-and-security
    linkText: Auth & Security
  - title: UI Studio (Canva-like)
    details: Customize every screen, button, Lucide icon, font, color, language, and static page with live 1:1 preview and JSON preset export/import.
    link: /en/features/ui-studio
    linkText: Explore UI Studio
  - title: CurseForge & Cloudflare R2 CDN
    details: Install mods and modpacks with version selection, Murmur2 reconciliation, one-click updates, and differential R2 sync.
    link: /en/features/cdn-r2
    linkText: Setup R2 & CurseForge
---

## The CentralCorp Ecosystem

CentralCorp brings together **five complementary components** to deploy, customize, and operate a Minecraft launcher while keeping full control over your data and bandwidth.

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/en/preview">
    <img src="/img/v2/launcher-home.png" alt="CentralCorp Launcher Interface">
    <span><strong>CentralCorp Launcher</strong><small>Tauri v2 + Rust desktop app (Windows, Linux, macOS) powered by <code>minecraft-rust-core</code>.</small></span>
  </a>
  <a class="ecosystem-card" href="/en/minecraft-launcher-panel">
    <img src="/img/v2/panel-dashboard.png" alt="CentralCorp Panel v2">
    <span><strong>CentralCorp Panel v2</strong><small>Self-hosted Laravel 11 panel with RBAC, TOTP 2FA, audit logs, news, and Microsoft player API.</small></span>
  </a>
  <a class="ecosystem-card" href="/en/features/ui-studio">
    <img src="/img/v2/panel-ui-studio.png" alt="CentralCorp UI Studio">
    <span><strong>UI Studio 1:1</strong><small>No-code visual editor with pixel-accurate live preview, 5-language overrides, and JSON presets.</small></span>
  </a>
  <a class="ecosystem-card" href="/en/install/step3">
    <img src="/img/installer.png" alt="CentralCorp Installer">
    <span><strong>Installer &amp; Azuriom Plugin</strong><small>Deploy the standalone panel via Installer or integrate directly into Azuriom 1.1+.</small></span>
  </a>
</div>

## Two Deployment Modes

| Feature | Standalone Panel (`centralpanel-v2`) | Azuriom Plugin (`centralcorp-panel-plugin`) |
|---|---|---|
| Hosting | Dedicated PHP 8.2+ hosting or subdomain | Inside your Azuriom 1.1+ website |
| Player Authentication | Azuriom (`API-extender`), Microsoft, or Hybrid | Native Azuriom (no API plugin needed), Microsoft, or Hybrid |
| Multi-Instances, Loaders, Optional Mods | ✅ Included | ✅ Included |
| CurseForge Manager (mods &amp; modpacks) | ✅ Included | ✅ Included |
| Cloudflare R2 CDN (differential sync) | ✅ Included | ✅ Included |
| UI Studio 1:1 &amp; 5 Languages | ✅ Included | ✅ Included |
| Interactive `Ignore` File Explorer | ✅ Included | ✅ Included |
| Anonymized Crash Logs (`CC-XXXX-XXXX`) | ✅ Included | ✅ Included |
| RBAC, 2FA (TOTP) &amp; Audit Logs | ✅ Panel only | Handled natively by Azuriom |
| Built-in News &amp; Player Bearer API | ✅ Panel only | Handled natively by Azuriom |

[Read the full Panel vs Azuriom Plugin comparison](/en/minecraft-launcher-panel).

## Quick Guides

1. [Prerequisites](/en/install/prerequis) · 2. [Fork &amp; Configure Launcher](/en/install/step1) · 3. [Deploy Panel or Plugin](/en/install/step3)
4. [UI Studio](/en/features/ui-studio) · 5. [CurseForge](/en/features/curseforge) · 6. [Cloudflare R2 CDN](/en/features/cdn-r2)
7. [Auth, RBAC, 2FA &amp; Logs](/en/features/auth-and-security) · 8. [Discord Rich Presence](/en/features/discord-rpc)

## Official Links

- **Launcher**: [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher) ([PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0))
- **Standalone Panel**: [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2) ([PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0))
- **Azuriom Plugin** *(private)*: exclusively on [Azuriom Market](https://market.azuriom.com/resources/163) (**€3.99**)
- **Installer**: [Installer Releases](https://github.com/CentralCorp/Installer/releases/latest) ([PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0), upstream Azuriom base under MIT)
- **Rust Core**: [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core) ([PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0))
- **Discord**: [Join CentralCorp Discord](https://discord.gg/VCmNXHvf77)
