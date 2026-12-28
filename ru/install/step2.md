---
title: "Шаг 2: Настройка лаунчера (Tauri v2)"
description: Настройка package.json, Cargo.toml, tauri.conf.json и иконок.
---

# Шаг 2: Настройка лаунчера

Отредактируйте `package.json`:

```json
{
  "name": "my-launcher",
  "productName": "My Launcher",
  "version": "1.0.0",
  "author": "Ваш-Ник, Riptiaz/Boulldogo/Vexato/Luuxis",
  "env": "panel",
  "settings": "https://panel.example.com/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/ВАШ-НИК/CentralCorp-Launcher.git"
  }
}
```

- `"env": "azuriom"` для [плагина Azuriom](https://market.azuriom.com/resources/163).
- Синхронизируйте `version` в `package.json`, `src-tauri/Cargo.toml` и `src-tauri/tauri.conf.json` (плюс `wix.version: "1.0.0.0"`).

Далее: [Шаг 3 — Панель или плагин](/ru/install/step3).
