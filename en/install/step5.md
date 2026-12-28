---
title: "Step 5: Build & Distribute (Tauri v2)"
description: Automatically compile CentralCorp Launcher for Windows, Linux, and macOS using GitHub Actions.
---

# Step 5: Build & Distribute

**CentralCorp Launcher v5** runs on **Tauri v2 + Rust** (`minecraft-rust-core`) and builds automatically for all platforms on GitHub Actions.

1. Open your fork on GitHub → **Actions** → enable workflows.
2. Bump the version in `package.json`, `src-tauri/Cargo.toml`, and `src-tauri/tauri.conf.json` (plus WiX 4-part version).
3. Commit, tag, and push:

```bash
git add -A
git commit -m "release: v1.0.1"
git tag v1.0.1
git push origin v2-opti --tags
```

Artifacts produced by GitHub Actions:
- **Windows**: `.exe` (NSIS) & `.msi` (WiX)
- **Linux**: `.AppImage` & `.deb`
- **macOS**: Universal `.dmg` (Apple Silicon + Intel)

Support: [CentralCorp Discord](https://discord.gg/VCmNXHvf77).
