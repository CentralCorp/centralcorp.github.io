---
title: "Schritt 5: Build & Verteilung (Tauri v2)"
description: Baue CentralCorp Launcher automatisch für Windows, Linux und macOS mit GitHub Actions.
---

# Schritt 5: Build & Verteilung

1. Aktiviere die Workflows in deinem GitHub-Fork unter **Actions**.
2. Aktualisiere die Version in `package.json`, `src-tauri/Cargo.toml` und `src-tauri/tauri.conf.json`.
3. Commit, Tag und Push:

```bash
git add -A && git commit -m "release: v1.0.1" && git tag v1.0.1 && git push origin v2-opti --tags
```

Ergebnisse: **Windows** (`.exe`/`.msi`), **Linux** (`.AppImage`/`.deb`), **macOS** (universal `.dmg`).
