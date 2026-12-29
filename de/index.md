---
layout: home
title: CentralCorp — Minecraft-Launcher Tauri v2, Web-Panel & Azuriom-Plugin
titleTemplate: false
description: Erstelle, personalisiere und verwalte deinen Multi-Instanz-Minecraft-Launcher mit Tauri v2 + Rust, Azuriom-/Microsoft-/Hybrid-Login, Auth-Guard, UI Studio, CurseForge und Cloudflare R2 CDN.

hero:
  name: CentralCorp
  text: Dein Launcher. Dein Panel. Deine Sicherheit.
  tagline: Ein komplettes und leicht verständliches Minecraft-Ökosystem – verwaltbar über ein kostenloses, selbst gehostetes Web-Panel oder direkt über das Azuriom-Plugin.
  actions:
    - theme: brand
      text: Installation starten
      link: /de/install/prerequis
    - theme: alt
      text: Launcher ansehen
      link: /de/preview
    - theme: alt
      text: Panel vs. Plugin
      link: /de/minecraft-launcher-panel

features:
  - title: Schneller Launcher (Tauri v2 + Rust)
    details: Mehrere Instanzen, Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge & Quilt, automatisches Java und Auto-Updates für Windows, Linux und macOS.
    link: /de/preview
    linkText: Vorschau ansehen
  - title: UI Studio (ohne Programmieren)
    details: Bearbeite jeden Bildschirm, Button, Icon, Farbe, Schriftart und Sprache bequem per Maus wie in Canva – mit einer exakten 1:1-Vorschau.
    link: /de/features/ui-studio
    linkText: UI Studio entdecken
  - title: Auth-Guard (Schutz vor Umgehung)
    details: Verhindere gefälschte Launcher und Namensdiebstahl durch einmalige kryptografische Tickets zwischen Panel, Launcher und deinem Minecraft-Server.
    link: /de/features/auth-guard
    linkText: Auth-Guard einrichten
  - title: CurseForge & Cloudflare R2 CDN
    details: Installiere Mods und Modpacks mit wenigen Klicks und hoste deine Dateien kostenlos bis zu 10 GB auf R2, um dein Hosting-Trafficlimit zu schonen.
    link: /de/features/cdn-r2
    linkText: R2 & CurseForge einrichten
---

## Das CentralCorp-Ökosystem auf einen Blick

CentralCorp vereint **6 einfache Bausteine**, die nahtlos zusammenspielen, damit du sofort einen fertigen Minecraft-Launcher bekommst:

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/de/preview">
    <img src="/img/v2/de/launcher-home.webp" alt="Startbildschirm des CentralCorp Launchers">
    <span><strong>CentralCorp Launcher</strong><small>Leichtgewichtige App für Windows, Linux und macOS (x64 &amp; ARM64), 100 % anpassbar.</small></span>
  </a>
  <a class="ecosystem-card" href="/de/minecraft-launcher-panel">
    <img src="/img/v2/de/panel-dashboard.webp" alt="CentralCorp Panel v2 Dashboard">
    <span><strong>Panel v2 &amp; Azuriom-Plugin</strong><small>Integrierter Dateimanager, Instanzen, Loader, Whitelist, Wartung, CurseForge, R2 und Logs.</small></span>
  </a>
  <a class="ecosystem-card" href="/de/features/ui-studio">
    <img src="/img/v2/de/panel-ui-studio.webp" alt="CentralCorp UI Studio">
    <span><strong>UI Studio 1:1</strong><small>Visueller Editor im Canva-Stil mit Live-Vorschau, 5 Sprachen und Theme-Import/-Export.</small></span>
  </a>
  <a class="ecosystem-card" href="/de/features/auth-guard">
    <img src="/img/v2/de/panel-auth-guard.webp" alt="CentralCorp Auth-Guard">
    <span><strong>CentralCorp Auth-Guard</strong><small>Serverschutz für Fabric, NeoForge, Forge (1.7.10 bis 1.21.8), Velocity, Paper und BungeeCord.</small></span>
  </a>
</div>

## Zwei Möglichkeiten, den Admin-Bereich zu installieren

| Funktion | Eigenständiges Panel (`centralpanel-v2`) | Azuriom-Plugin (`centralcorp-panel-plugin`) |
|---|---|---|
| Eigenes Webhosting nötig | Ja (PHP 8.2+) | Nein (direkt in deiner Azuriom 1.1+ Website) |
| **API-Extender**-Plugin nötig? | **Ja** *(nur im Azuriom- / Hybrid-Modus)* | **Nein** (nativ integriert) |
| Externes **FileManager**-Plugin nötig? | **Nein** (integriert!) | **Nein** (integriert!) |
| **Skin API** (+ optional **Skin3D Viewer**) | Empfohlen *(bei Azuriom / Hybrid)* | Empfohlen *(bei Azuriom / Hybrid)* |
| Multi-Instanzen, Loader, Mods, CurseForge, R2 | ✅ Identisch | ✅ Identisch |
| UI Studio 1:1, Whitelist & Wartung (inkl. Microsoft-Spieler) | ✅ Identisch | ✅ Identisch |
| **Auth-Guard** (Standardmodus `Strict`) | ✅ Identisch | ✅ Identisch |
| RBAC, 2FA TOTP, Audit-Logs & News | ✅ Im Panel enthalten | Nativ von Azuriom verwaltet |

[Ausführlichen Vergleich und empfohlene Azuriom-Plugins ansehen](/de/minecraft-launcher-panel).

## Empfohlener Einstieg (Schritt für Schritt)

1. [Voraussetzungen & Azuriom-Abhängigkeiten](/de/install/prerequis) — Was du vor dem Start brauchst.
2. [Schritt 1: GitHub-Konto und eigene Kopie (Fork) erstellen](/de/install/step1).
3. [Schritt 2: Namen und Logo des Launchers anpassen](/de/install/step2).
4. [Schritt 3: Panel oder Azuriom-Plugin installieren](/de/install/step3).
5. [Schritt 4: Server, Mods, Whitelist und Wartung konfigurieren](/de/install/step4).
6. [Schritt 5: Automatischen Build starten](/de/install/step5).

## Ausführliche Guides nach Funktion

- [UI Studio (Oberfläche ohne Code anpassen)](/de/features/ui-studio)
- [CurseForge (Mods und Modpacks mit 1 Klick)](/de/features/curseforge)
- [Cloudflare R2 CDN (schnelle und kostenlose Downloads)](/de/features/cdn-r2)
- [Login, Rollen, 2FA, Wartung & anonymisierte Logs](/de/features/auth-and-security)
- [Auth-Guard (gefälschte Launcher & Namensdiebstahl verhindern)](/de/features/auth-guard)
- [Discord Rich Presence (Discord-Status der Spieler)](/de/features/discord-rpc)

## Offizielle Ressourcen

- **Launcher**: [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher)
- **Eigenständiges Panel**: [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2)
- **Azuriom-Plugin** *(privat, 3,99€)*: [Azuriom Market](https://market.azuriom.com/resources/163)
- **Auth-Guard (Server-Mods & Plugins)**: [CentralCorp/centralcorp-auth-guard](https://github.com/CentralCorp/centralcorp-auth-guard)
- **Automatischer Installer**: [Installer Releases](https://github.com/CentralCorp/Installer/releases/latest)
- **Rust-Core**: [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core)
- **Discord-Support**: [Dem CentralCorp-Discord beitreten](https://discord.gg/VCmNXHvf77)
