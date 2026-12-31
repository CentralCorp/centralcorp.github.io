<p align="center">
  <img src="public/img/logo.png" alt="CentralCorp logo" width="720">
</p>

# CentralCorp Website and Documentation

This repository contains the official CentralCorp website and documentation in 5 languages (FR, EN, ES, DE, RU) for the CentralCorp Minecraft launcher ecosystem (Tauri v2 + Rust, self-hosted Laravel panel, Azuriom plugin, and installer).

[![Deploy VitePress](https://github.com/CentralCorp/centralcorp.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/CentralCorp/centralcorp.github.io/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/badge/website-centralcorp.github.io-0ea5e9.svg)](https://centralcorp.github.io/)
[![VitePress](https://img.shields.io/badge/docs-VitePress-646cff.svg)](https://vitepress.dev/)
[![License: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-3451b2.svg)](LICENSE)

**[Open the CentralCorp website](https://centralcorp.github.io/)** · **[Panel vs Plugin](https://centralcorp.github.io/en/minecraft-launcher-panel)** · **[Installation](https://centralcorp.github.io/en/install/prerequis)** · **[Launcher preview](https://centralcorp.github.io/en/preview)**

## CentralCorp at a glance

| Minecraft launcher | Web panel | Installer |
| --- | --- | --- |
| ![CentralCorp Minecraft Launcher home screen](public/img/v2/fr/launcher-home.webp) | ![CentralCorp Panel v2 dashboard](public/img/v2/fr/panel-dashboard.webp) | ![CentralCorp Installer deployment screen](public/img/v2/fr/installer.webp) |

## Documentation scope

- Launcher **Tauri v2 + Rust** (`minecraft-rust-core`), multi-instances, Vanilla / Forge / Fabric / LegacyFabric / NeoForge / Quilt;
- Authentication: **Azuriom**, **Microsoft (Entra ID)**, and **Hybrid**;
- **UI Studio 1:1** (no-code visual editor, 5 languages, presets JSON, static pages);
- **CurseForge Manager** (version selector, chunked modpacks, Murmur2 reconciliation);
- **Cloudflare R2 CDN** (differential sync, parallel upload/prune with progress bar);
- **Panel RBAC, 2FA (TOTP), Audit Logs**, and **anonymized Player Crash Logs** (`CC-XXXX-XXXX`);
- **Discord Rich Presence** (global & per-instance);
- Standalone **Panel v2** vs private paid **Azuriom Plugin** (exclusively on [Azuriom Market](https://market.azuriom.com/resources/163) — 3.99€).

## Local development

```bash
npm install
npm run docs:dev
```

Build the production site with:

```bash
npm run docs:build
```

## CentralCorp ecosystem

- [Documentation and website](https://github.com/CentralCorp/centralcorp.github.io) — this product site and its guides
- [CentralCorp Launcher](https://github.com/CentralCorp/CentralCorp-Launcher) — customizable player application
- [CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2) — self-hosted Minecraft Launcher Panel
- [CentralCorp Installer](https://github.com/CentralCorp/Installer) — hosting checks and panel deployment
- [CentralCorp Azuriom Plugin](https://market.azuriom.com/resources/163) — private paid plugin (3.99€ on Azuriom Market)

## License

This documentation repository is distributed under the [PolyForm Noncommercial License 1.0.0](LICENSE) with a separate [Game Server Additional Permission](ADDITIONAL-PERMISSIONS.md) granted by CentralCorp:

- ✅ Allowed: operating a free-to-access Minecraft / game server, even with a store, paid ranks, cosmetics, or donations.
- ✅ Allowed: distributing the compiled launcher free of charge to players of that server.
- ❌ Forbidden: selling, reselling, renting, directly monetizing, or offering as a paid SaaS the software or any fork/derivative version.
