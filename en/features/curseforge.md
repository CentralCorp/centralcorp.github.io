---
title: "CurseForge: install mods and modpacks in a few clicks"
description: Beginner guide to getting a free CurseForge API key, installing mods or large modpacks, and updating everything in 1 click.
---

# CurseForge Manager (Mods & Modpacks)

The built-in **CurseForge** manager (*Launcher & Content → CurseForge*) works the exact same way on both **Panel v2** and the **Azuriom Plugin**.

![CentralCorp CurseForge manager](/img/v2/en/panel-curseforge.webp)

## 1. Get your free API key (2 minutes)

1. Go to the **[CurseForge Developer Console](https://console.curseforge.com/)**.
2. Create a free developer account.
3. Click **API Keys** and generate a new key (it always starts with **`$2a$10$`**).
4. Copy the **entire** key (no spaces before or after) and paste it into **CurseForge → API Key**.

::: warning HTTP 403 error?
Make sure your key starts with `$2a$10$` and has no hidden trailing space at the end.
:::

## 2. Install a mod (and pick its version)

1. Select your active instance at the top of the page.
2. Search for a mod (e.g., *JEI*, *JourneyMap*, *Sodium*).
3. Only versions **compatible** with your Minecraft version and loader will appear.
4. Click **Install** to grab the latest release, or open the version list to pick a specific one!

## 3. Install a full modpack (even 400+ mods)

Large modpacks are installed **in small batches** so your web hosting never times out or crashes. At the end, a clear summary shows:
- **Installed**: mods downloaded and ready to play.
- **Skipped (non-.jar)**: non-mod files or secondary pack assets.
- **Failed**: mods blocked from third-party downloads by their author (you can add these manually via the file manager).

## 4. 1-click updates & external mods

- `.jar` files uploaded manually are kept separate from CurseForge mods.
- Click **Reconcile** (Murmur2 fingerprint) to automatically recognize your existing mods and enable **1-click updates**.
