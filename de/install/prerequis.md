---
title: Voraussetzungen und Azuriom-Abhängigkeiten
description: Einfache Übersicht über benötigte Tools, Hosting und Azuriom-Plugins (API-Extender, Skin API, Skin3D Viewer) für die Installation von CentralCorp.
---

# Voraussetzungen (einfach erklärt)

Bevor du loslegst, siehst du hier genau, was du vorbereiten solltest. **Keine Sorge**: Du musst nicht programmieren können, um alles einzurichten!

## 1. Um deinen Launcher vorzubereiten (auf deinem PC)

| Tool | Wofür wird es gebraucht? | Link |
|---|---|---|
| **GitHub-Konto** | Speichert dein Projekt und **erstellt den Launcher automatisch** (kostenlos) | [GitHub-Konto erstellen](https://github.com/) |
| **Git** *(oder GitHub Desktop)* | Zum Herunterladen und Hochladen deiner Änderungen | [Git](https://git-scm.com/downloads) / [GitHub Desktop](https://desktop.github.com/) |
| **Visual Studio Code** | Einfacher Editor, um 2–3 Textdateien anzupassen (Name, Logo, URL) | [VS Code herunterladen](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** *(optional)* | Nur nötig, wenn du den Launcher lokal testen möchtest | [Node.js herunterladen](https://nodejs.org/) |
| **Rust** *(optional)* | Nicht nötig, wenn GitHub deinen Launcher automatisch baut | [Rust installieren](https://rustup.rs/) |

## 2. Für das eigenständige Panel (`centralpanel-v2`)

- Ein Webhosting mit **PHP 8.2+** (Standard-Erweiterungen werden automatisch vom Installer geprüft).
- Eine **SQLite-Datenbank** *(sofort einsatzbereit, keine Einrichtung nötig)* **oder MySQL / MariaDB** *(nicht zwingend erforderlich, aber für dauerhafte Installationen empfohlen)*.
- Eine **Domain oder Subdomain mit HTTPS** (z. B. `https://panel.deineseite.de`).
- **FTP/SFTP-Zugang** (z. B. FileZilla) oder der Dateimanager deines Hosters.

::: info Kein externes FileManager-Plugin mehr nötig!
Der Dateimanager ist jetzt **direkt** sowohl im Panel v2 ALS AUCH im Azuriom-Plugin integriert.
:::

## 3. Benötigte / empfohlene Azuriom-Plugins

### Wenn du das **eigenständige Panel** mit **Azuriom-** oder **Hybrid-Login** nutzt:

| Azuriom-Plugin | Status | Zweck | Link |
|---|---|---|---|
| **API-Extender** | **Pflicht** | Erlaubt dem eigenständigen Panel, die Liste deiner Azuriom-Spieler und -Rollen abzurufen | [API-Extender herunterladen](https://market.azuriom.com/resources/167) |
| **Skin API** | **Empfohlen** | Ermöglicht Spielern, Skin und Cape zu verwalten und anzuzeigen | [Skin API herunterladen](https://market.azuriom.com/resources/18) |
| **Skin3D Viewer** | **Optional** | Zeigt Skins animiert in 3D an (kompatibel mit Skin API) | [Skin3D Viewer herunterladen](https://market.azuriom.com/resources/148) |

### Wenn du das **Azuriom-Plugin** (`centralcorp-panel-plugin`) nutzt:

- Eine funktionierende **Azuriom 1.1+** Website mit **HTTPS**.
- **API-Extender ist NICHT nötig** (das Plugin kommuniziert bereits direkt mit Azuriom).
- **`filemanager` ist NICHT nötig** (der Dateimanager ist integriert!).
- **Skin API** ([Link](https://market.azuriom.com/resources/18)) + **Skin3D Viewer** ([Link](https://market.azuriom.com/resources/148)) sind empfohlen, wenn du den **Azuriom-** oder **Hybrid-Modus** verwendest.

## 4. Optionale kostenlose Dienste (je nach Bedarf)

- [Discord Developer Portal](https://discord.com/developers/applications) — um das Spiel im Discord-Status der Spieler anzuzeigen (RPC).
- [CurseForge Developer Console](https://console.curseforge.com/) — um Mods und Modpacks mit 1 Klick zu installieren.
- [Cloudflare Dashboard (R2)](https://dash.cloudflare.com/) — um deine Dateien kostenlos bis zu 10 GB zu hosten, ohne das Trafficlimit deines Webhostings zu belasten.
- [Azure-Portal / Entra ID](https://portal.azure.com/) — nur nötig, wenn du den **Microsoft-** oder **Hybrid-Login** aktivierst.

Weiter zu [Schritt 1: GitHub & Fork](/de/install/step1).
