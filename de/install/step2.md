---
title: "Schritt 2: Launcher konfigurieren (Tauri v2)"
description: Konfiguriere package.json, Cargo.toml, tauri.conf.json und Icons.
---

# Schritt 2: Launcher-Konfiguration

Bearbeite `package.json`:

```json
{
  "name": "mein-launcher",
  "productName": "Mein Launcher",
  "version": "1.0.0",
  "author": "Dein-Name, Riptiaz/Boulldogo/Vexato/Luuxis",
  "env": "panel",
  "settings": "https://panel.example.com/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/DEIN-NAME/CentralCorp-Launcher.git"
  }
}
```

- `"env": "azuriom"` für das [Azuriom-Plugin](https://market.azuriom.com/resources/163).
- Synchronisiere `version` in `package.json`, `src-tauri/Cargo.toml` und `src-tauri/tauri.conf.json` (plus `wix.version: "1.0.0.0"`).

Weiter: [Schritt 3 — Panel oder Plugin](/de/install/step3).
