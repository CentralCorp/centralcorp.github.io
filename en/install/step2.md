---
title: "Step 2: Configure the Launcher (Tauri v2)"
description: Configure package.json, tauri.conf.json, Cargo.toml, and your panel or Azuriom plugin URL before building CentralCorp Launcher.
---

# Step 2: Configure the Launcher (Tauri v2)

::: info 🎯 Goal
Customize your launcher’s identity (name, version, icon, GitHub repository) and connect it to your standalone panel or Azuriom plugin.
:::

## 1. Configure `package.json`

Open `package.json` at the root of your fork:

```json
{
  "name": "my-server-launcher",
  "productName": "My Server Launcher",
  "version": "1.0.0",
  "description": "Official launcher for My Server",
  "author": "Your-Name, Riptiaz/Boulldogo/Vexato/Luuxis",
  "env": "panel",
  "settings": "https://panel.yoursite.com/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/YOUR-USERNAME/CentralCorp-Launcher.git"
  }
}
```

### Choosing `env`

- `"panel"`: if you use **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)**.
- `"azuriom"`: if you use **[the Azuriom plugin](https://market.azuriom.com/resources/163)** (no external API plugin needed). `settings` must then point to your Azuriom site root URL (e.g. `https://yoursite.com/`).

::: danger ❌ Mandatory attribution
Keep the original credits in `author` and add your name alongside them, in accordance with the launcher’s [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) license (commercial use and redistribution prohibited without written permission).
:::

## 2. Configure `src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml`

Keep the version number synchronized in all three files:

- `package.json` → `"version": "1.0.0"`
- `src-tauri/Cargo.toml` → `version = "1.0.0"`
- `src-tauri/tauri.conf.json` → `"version": "1.0.0"`, `"productName": "My Server Launcher"`, `"identifier": "com.yoursite.launcher"`, and `bundle.windows.wix.version: "1.0.0.0"`.

## 3. Replace the icons

Replace your application icons in `src-tauri/icons/` (`icon.ico`, `icon.icns`, `icon.png`, `32x32.png`, `128x128.png`).

## 4. Test the interface locally *(optional)*

```bash
npm install
```

For a full local Tauri build/test, make sure you have [Rust](https://rustup.rs/) installed. Otherwise, go straight to [Step 3: Deploy the Panel or Plugin](/en/install/step3) — GitHub Actions will compile the binaries for you in Step 5!
