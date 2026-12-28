---
title: "Paso 2: Configurar el Launcher (Tauri v2)"
description: Configura package.json, Cargo.toml, tauri.conf.json e iconos de CentralCorp Launcher.
---

# Paso 2: Configuración del Launcher

Edita `package.json`:

```json
{
  "name": "mi-launcher",
  "productName": "Mi Launcher",
  "version": "1.0.0",
  "author": "Tu-Nombre, Riptiaz/Boulldogo/Vexato/Luuxis",
  "env": "panel",
  "settings": "https://panel.tudominio.com/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/TU-USUARIO/CentralCorp-Launcher.git"
  }
}
```

- Usa `"env": "azuriom"` si instalas el [Plugin Azuriom](https://market.azuriom.com/resources/163).
- Sincroniza `version` en `package.json`, `src-tauri/Cargo.toml` y `src-tauri/tauri.conf.json` (y `wix.version: "1.0.0.0"`).
- Reemplaza los iconos en `src-tauri/icons/`.

Siguiente: [Paso 3 — Panel o Plugin](/es/install/step3).
