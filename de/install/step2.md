---
title: "Schritt 2: Launcher konfigurieren (Tauri v2)"
description: Konfiguriere package.json, tauri.conf.json, Cargo.toml und die URL deines Panels oder Azuriom-Plugins vor dem Kompilieren des CentralCorp Launchers.
---

# Schritt 2: Launcher konfigurieren (Tauri v2)

::: info 🎯 Ziel
Passe die Identität deines Launchers an (Name, Version, Icon, GitHub-Repository) und verbinde ihn mit deinem eigenständigen Panel oder dem Azuriom-Plugin.
:::

## 1. `package.json` konfigurieren

Öffne `package.json` im Hauptverzeichnis deines Forks:

```json
{
  "name": "mein-server-launcher",
  "productName": "Mein Server Launcher",
  "version": "1.0.0",
  "description": "Offizieller Launcher für Mein Server",
  "author": "Dein-Name, CentralCorp",
  "env": "panel",
  "settings": "https://panel.deineseite.de/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/DEIN-NAME/CentralCorp-Launcher.git"
  }
}
```

### Wahl von `env`

- `"panel"`: wenn du das **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** nutzt.
- `"azuriom"`: wenn du **[das Azuriom-Plugin](https://market.azuriom.com/resources/163)** nutzt (ohne externes API-Plugin). `settings` muss dann auf die Basis-URL deiner Azuriom-Website zeigen (z. B. `https://deineseite.de/`).

::: danger ❌ Pflichtangabe (Attribution)
Behalte `CentralCorp` in `author` bei und füge deinen Namen daneben hinzu – gemäß der [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0)-Lizenz des Launchers. Mit der separaten [Zusatzgenehmigung](https://github.com/CentralCorp/CentralCorp-Launcher/blob/master/ADDITIONAL-PERMISSIONS.md) darfst du die Software für einen kostenlos zugänglichen Minecraft-Server nutzen (auch mit Shop, bezahlten Rängen, Kosmetika oder Spenden) und den kompilierten Launcher kostenlos verteilen; der Verkauf, Weiterverkauf, die Vermietung oder das Anbieten als kostenpflichtiges SaaS (inkl. Forks) bleibt untersagt.
:::

## 2. `src-tauri/tauri.conf.json` und `src-tauri/Cargo.toml` konfigurieren

Halte die Versionsnummer in allen drei Dateien synchron:

- `package.json` → `"version": "1.0.0"`
- `src-tauri/Cargo.toml` → `version = "1.0.0"`
- `src-tauri/tauri.conf.json` → `"version": "1.0.0"`, `"productName": "Mein Server Launcher"`, `"identifier": "de.deineseite.launcher"` sowie `bundle.windows.wix.version: "1.0.0.0"`.

## 3. Icons ersetzen

Ersetze die Anwendungs-Icons in `src-tauri/icons/` (`icon.ico`, `icon.icns`, `icon.png`, `32x32.png`, `128x128.png`).

## 4. Oberfläche lokal testen *(optional)*

```bash
npm install
```

Für einen vollständigen lokalen Tauri-Build muss [Rust](https://rustup.rs/) installiert sein. Ansonsten gehe direkt zu [Schritt 3: Panel oder Plugin bereitstellen](/de/install/step3) — GitHub Actions kompiliert die Binaries in Schritt 5 automatisch für dich!
