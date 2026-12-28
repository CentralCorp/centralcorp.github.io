---
title: "Step 3: Deploy Panel or Azuriom Plugin"
description: Deploy CentralCorp Panel v2 with the automatic Installer or install the native Azuriom v2.1 plugin.
---

# Step 3: Deploy Panel or Azuriom Plugin

## Option A: Standalone Panel (`centralpanel-v2`) via Installer

1. Download `installer.zip` from [CentralCorp/Installer Releases](https://github.com/CentralCorp/Installer/releases/latest).
2. Upload & extract into a dedicated **PHP 8.2+** HTTPS subdomain (`https://panel.example.com`).
3. Open the URL, select your language (**English default**, Français, Español, Deutsch, Русский), verify checks, connect MySQL/MariaDB, and create your first **Admin** account.

![CentralCorp Installer](/img/installer.png)
![Create Admin Account](/img/admincr.png)

::: danger Security
Enable **2FA (Google/Microsoft Authenticator)** in your panel profile right after first login.
:::

## Option B: Azuriom Plugin (`centralcorp-panel-plugin`)

1. Purchase and download the plugin (private, **€3.99**) exclusively on [Azuriom Market](https://market.azuriom.com/resources/163), then extract it into `plugins/centralcorp`.
2. Enable it in **Admin → Plugins** on **Azuriom 1.1+**.
3. No `API-extender` plugin is needed. Optional Azuriom plugins: `filemanager` and `skin-api`.

Next: [Step 4 — Configuration](/en/install/step4).
