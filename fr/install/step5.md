---
title: "Étape 5 : Compilation & Distribution (Tauri v2)"
description: Compilez automatiquement votre launcher CentralCorp pour Windows, Linux et macOS grâce à GitHub Actions.
---

# Étape 5 : Compilation & Distribution

Le launcher **CentralCorp v5** utilise **Tauri v2 + Rust** (`minecraft-rust-core`). La compilation pour Windows, Linux et macOS est **100 % automatisée** via GitHub Actions.

## 1. Activer GitHub Actions sur votre fork

1. Ouvrez votre fork sur GitHub → onglet **Actions**.
2. Cliquez sur **I understand my workflows, go ahead and enable them**.

## 2. Publier une nouvelle version

1. Incrémentez le numéro de version dans `package.json`, `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json` (ex. `1.0.1` et `1.0.1.0` pour WiX).
2. Créez un commit et poussez sur la branche configurée (`v2-opti`, `master` ou un tag `v*`) :

```bash
git add -A
git commit -m "release: v1.0.1"
git tag v1.0.1
git push origin v2-opti --tags
```

3. Le workflow [`Launcher Build`](https://github.com/CentralCorp/CentralCorp-Launcher/actions) compile en parallèle sur :
   - `windows-latest` → installateurs `.exe` (NSIS) et `.msi` (WiX)
   - `ubuntu-22.04` → `.AppImage` et `.deb`
   - `macos-15-intel` → build universel `.dmg` (Apple Silicon + Intel)

## 3. Auto-mise à jour & support

- Les releases GitHub publiées sur votre fork alimentent automatiquement la détection de mise à jour du launcher.
- Pour vérifier l’état de vos builds, consultez l’onglet **Actions** de votre fork.
- Besoin d’aide ? Rejoignez le [Discord CentralCorp](https://discord.gg/VCmNXHvf77).
