---
title: "Шаг 5: Сборка и распространение (Tauri v2)"
description: Автоматическая сборка CentralCorp Launcher для Windows, Linux и macOS через GitHub Actions.
---

# Шаг 5: Сборка и распространение

1. В вашем fork на GitHub → **Actions** → включите workflows.
2. Обновите версию в `package.json`, `src-tauri/Cargo.toml` и `src-tauri/tauri.conf.json`.
3. Выполните commit, tag и push:

```bash
git add -A && git commit -m "release: v1.0.1" && git tag v1.0.1 && git push origin v2-opti --tags
```

Сборки: **Windows** (`.exe`/`.msi`), **Linux** (`.AppImage`/`.deb`), **macOS** (универсальный `.dmg`).
