---
title: "Paso 5: Compilación y distribución (Tauri v2)"
description: Compila CentralCorp Launcher para Windows, Linux y macOS usando GitHub Actions.
---

# Paso 5: Compilación y distribución

1. En tu fork de GitHub → **Actions** → activa los workflows.
2. Actualiza la versión en `package.json`, `src-tauri/Cargo.toml` y `src-tauri/tauri.conf.json`.
3. Haz commit, tag y push:

```bash
git add -A && git commit -m "release: v1.0.1" && git tag v1.0.1 && git push origin v2-opti --tags
```

Artefactos generados: **Windows** (`.exe`/`.msi`), **Linux** (`.AppImage`/`.deb`), **macOS** (universal `.dmg`).

Soporte: [Discord CentralCorp](https://discord.gg/VCmNXHvf77).
