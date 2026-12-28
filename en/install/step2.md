---
title: "Step 2: Configure the Launcher (Tauri v2)"
description: Configure package.json, tauri.conf.json, Cargo.toml, icons, and backend URL for CentralCorp Launcher.
---

# Step 2: Launcher Configuration (Tauri v2)

## 1. Edit `package.json`

```json
{
  "name": "my-server-launcher",
  "productName": "My Server Launcher",
  "version": "1.0.0",
  "description": "Official launcher for My Server",
  "author": "Your-Name, Riptiaz/Boulldogo/Vexato/Luuxis",
  "env": "panel",
  "settings": "https://panel.example.com/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/YOUR-USERNAME/CentralCorp-Launcher.git"
  }
}
```

- `"env": "panel"` for [CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2).
- `"env": "azuriom"` for the [Azuriom Plugin](https://market.azuriom.com/resources/163) (point `settings` to your Azuriom site root).
- Keep the original author credits in `author` per the [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) license (commercial use or resale requires written permission).

## 2. Sync version in `src-tauri/Cargo.toml` & `src-tauri/tauri.conf.json`

Update `version` in all three files (`1.0.0` + `bundle.windows.wix.version: "1.0.0.0"`), set `productName` and `identifier`, and replace icons inside `src-tauri/icons/`.

Next: [Step 3 — Deploy Panel or Plugin](/en/install/step3).
