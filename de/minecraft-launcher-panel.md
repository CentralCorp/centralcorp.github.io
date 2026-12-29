---
title: "Eigenständiges Panel vs. Azuriom-Plugin: Was soll ich wählen?"
description: Vergleiche CentralCorp Panel v2 und das Azuriom-Plugin im Detail (integrierter Dateimanager, Azuriom-Abhängigkeiten, Whitelist, Wartung, Auth-Guard und 1:1-Gleichstand).
---

# Eigenständiges Panel vs. Azuriom-Plugin

**CentralCorp** bietet dir genau dieselben Launcher-Verwaltungswerkzeuge in zwei Varianten zur Auswahl:

- **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** — ein **kostenloses, eigenständiges** Admin-Panel, das du auf deinem Webhosting installierst (über den [automatischen Installer](/de/install/step3)).
- **CentralCorp Panel Plugin** — ein **privates, kostenpflichtiges Plugin (3,99€)**, das sich direkt in deine **Azuriom 1.1+** Website integriert und ausschließlich über den [Azuriom Market](https://market.azuriom.com/resources/163) erhältlich ist.

Beide bieten heute **dasselbe Layout, dieselben Texte, dieselben Übersetzungen (FR, EN, ES, DE, RU)** und einen **integrierten Dateimanager** (du brauchst **kein** externes `filemanager`-Plugin mehr zu installieren!).

![CentralCorp Panel v2 Dashboard](/img/v2/de/panel-dashboard.webp)

## Vollständige Vergleichstabelle

| Funktion | Panel v2 (`centralpanel-v2`) | Azuriom-Plugin (`v2.1.32+`) |
|---|---|---|
| Eigenes Webhosting erforderlich | Ja (PHP 8.2+ oder Subdomain) | Nein (direkt in Azuriom installiert) |
| **Externes `filemanager`-Plugin nötig** | **Nein (integriert)** | **Nein (integriert)** |
| **`API-Extender`-Plugin nötig** | **Ja** *(nur im Azuriom- / Hybrid-Modus)* | **Nein** (native Azuriom-API) |
| **Skin API / Skin3D Viewer** | Empfohlen *(bei Azuriom / Hybrid)* | Empfohlen *(bei Azuriom / Hybrid)* |
| Nur Microsoft-Login | ✅ Konten, Rollen & API integriert | ✅ Kompatibel |
| Azuriom- oder Hybrid-Login | ✅ (mit `API-Extender`) | ✅ (nativ ohne API-Plugin) |
| Isolierte Multi-Instanzen | ✅ | ✅ |
| Loader: Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge, Quilt | ✅ | ✅ |
| Dateimanager + `Ignore`-Explorer | ✅ Integriert | ✅ Integriert |
| **Whitelist** (global / Instanz, manuell, **Microsoft-Spieler**, Rollen) | ✅ | ✅ *(identisch, mit nativen Azuriom-Nutzern/-Rollen)* |
| **Globale & instanzbezogene Wartung** (inkl. auswählbarer **Microsoft-Spieler**) | ✅ | ✅ *(identisch, mit nativen Azuriom-Nutzern/-Rollen)* |
| **Auth-Guard** (Standardmodus **`Strict`**, Ed25519-Schlüssel, Server-Tokens) | ✅ | ✅ |
| **CurseForge** (Mods, Modpacks, Versionswahl, Murmur2-Abgleich) | ✅ | ✅ |
| **Cloudflare R2 CDN** (Differenz-Sync & Bereinigung mit Fortschritt) | ✅ | ✅ |
| **UI Studio 1:1** (ohne Code, 5 Sprachen, JSON-Presets, statische Seiten) | ✅ | ✅ |
| **Discord Rich Presence** (global & pro Instanz) | ✅ | ✅ |
| **Anonymisierte Spieler-Crash-Logs** (`CC-XXXX-XXXX`) | ✅ | ✅ |
| **RBAC** (Rollen/Berechtigungen im Panel) | ✅ Exklusiv im Panel | Von Azuriom verwaltet |
| **2FA Google/Microsoft Auth** (QR-Code) | ✅ Exklusiv im Panel | Von Azuriom verwaltet |
| **Admin-Audit-Logs** (maskierte IP + Auto-Bereinigung) | ✅ Exklusiv im Panel | Von Azuriom verwaltet |
| **Integrierte News** | ✅ Exklusiv im Panel | Native Azuriom-Beiträge |

## Wichtige Azuriom-Plugins (je nach Wahl)

| Azuriom-Plugin | Offizieller Link | Zweck | Pflicht? |
|---|---|---|---|
| **CentralCorp Panel Plugin** *(3,99€)* | [Azuriom Market #163](https://market.azuriom.com/resources/163) | Integriert das gesamte Panel direkt in Azuriom | Nur, wenn du das **Plugin** wählst |
| **API-Extender** | [Azuriom Market #167](https://market.azuriom.com/resources/167) | Ermöglicht dem **eigenständigen Panel**, Azuriom-Konten, Rollen und Spielernamen auszulesen | **Ja** für das **eigenständige Panel** im **Azuriom-** oder **Hybrid-Modus**. *Nicht nötig beim Plugin.* |
| **Skin API** | [Azuriom Market #18](https://market.azuriom.com/resources/18) | Ermöglicht Spielern, ihren Minecraft-Skin und ihr Cape zu ändern und anzuzeigen | **Empfohlen** im **Azuriom-** oder **Hybrid-Modus** (Panel und Plugin) |
| **Skin3D Viewer** | [Azuriom Market #148](https://market.azuriom.com/resources/148) | Fügt eine animierte 3D-Skin-Vorschau hinzu (kompatibel mit Skin API) | **Optional** (empfohlen als Ergänzung zu Skin API) |
| ~~`filemanager`~~ | *(nicht mehr nötig)* | Ersetzt durch den **direkt integrierten** Dateimanager | **Nein — nicht mehr erforderlich!** |

## Wofür soll ich mich entscheiden?

- **Du hast bereits eine Azuriom-Website und willst alles an einem Ort?** → Wähle das **Azuriom-Plugin** (kein API-Extender und kein separates Webhosting nötig).
- **Du nutzt kein Azuriom (nur Microsoft-Login)** oder möchtest das Panel mit **RBAC**, **eigener 2FA** und **Audit-Logs** getrennt betreiben? → Wähle das **eigenständige Panel v2**.

Weiter zu den [Voraussetzungen und Abhängigkeiten](/de/install/prerequis).
