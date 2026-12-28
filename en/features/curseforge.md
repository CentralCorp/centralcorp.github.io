---
title: "CurseForge: Mods & Modpacks Manager"
description: Get your CurseForge API key, install mods with version selection, chunked modpacks, Murmur2 reconciliation, and one-click updates.
---

# CurseForge Manager

Available on both **Panel v2** and **Azuriom Plugin**, scoped to the active instance.

![CentralCorp CurseForge Manager](/img/v2/panel-curseforge.png)

## 1. Get a CurseForge API Key

1. Visit the **[CurseForge Developer Console](https://console.curseforge.com/)**.
2. Create a developer account / organization (free) and generate an API key (`$2a$10$...`).
3. Paste the **entire key** (including `$2a$10$`) into **CurseForge → API Key**.

## 2. Mods, Version Picker & Modpacks

- Search filters automatically by the active instance's **Minecraft version** and **loader**.
- Pick the latest compatible release by default or **choose a specific version manually**.
- Supports 6-, 7-, and 8-digit CurseForge file IDs with automatic `mediafilez.forgecdn.net` / `edge.forgecdn.net` fallback and ZIP `PK` validation.
- Large modpacks install in chunks (`prepare` → `install-batch` → `finalize`) and clearly separate **Installed**, **Skipped (non-.jar)**, and **Failed** entries.
- **Murmur2 fingerprint reconciliation** links manually uploaded `.jar` files to CurseForge for **one-click updates**.
