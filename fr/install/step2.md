---
title: "Étape 2 : Configurer le Launcher (Tauri v2)"
description: Configurez package.json, tauri.conf.json, Cargo.toml et l’URL de votre panel ou plugin Azuriom avant de compiler CentralCorp Launcher.
---

# Étape 2 : Configuration du Launcher (Tauri v2)

::: info 🎯 Objectif
Personnaliser l’identité de votre launcher (nom, version, icône, dépôt GitHub) et le relier à votre panel autonome ou plugin Azuriom.
:::

## 1. Configurer `package.json`

Ouvrez `package.json` à la racine du fork :

```json
{
  "name": "mon-serveur-launcher",
  "productName": "Mon Serveur Launcher",
  "version": "1.0.0",
  "description": "Launcher officiel de Mon Serveur",
  "author": "Votre-Pseudo, CentralCorp",
  "env": "panel",
  "settings": "https://panel.votresite.fr/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/VOTRE-PSEUDO/CentralCorp-Launcher.git"
  }
}
```

### Choix de `env`

- `"panel"` : si vous utilisez **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)**.
- `"azuriom"` : si vous utilisez **[le plugin Azuriom](https://market.azuriom.com/resources/163)** (sans plugin API externe). `settings` doit alors pointer vers l’URL racine de votre site Azuriom (ex. `https://votresite.fr/`).

::: danger ❌ Attribution obligatoire
Conservez `CentralCorp` dans `author` et ajoutez votre nom à côté, conformément à la licence [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) du launcher. Grâce à la [permission additionnelle séparée](https://github.com/CentralCorp/CentralCorp-Launcher/blob/master/ADDITIONAL-PERMISSIONS.md), vous pouvez l’utiliser pour un serveur Minecraft gratuit d’accès (même avec boutique, grades payants, cosmétiques ou dons) et distribuer le launcher compilé gratuitement ; vendre, revendre, louer ou proposer le logiciel ou un fork en SaaS payant reste interdit.
:::

## 2. Configurer `src-tauri/tauri.conf.json` et `src-tauri/Cargo.toml`

Gardez le numéro de version synchronisé dans les trois fichiers :

- `package.json` → `"version": "1.0.0"`
- `src-tauri/Cargo.toml` → `version = "1.0.0"`
- `src-tauri/tauri.conf.json` → `"version": "1.0.0"`, `"productName": "Mon Serveur Launcher"`, `"identifier": "fr.votresite.launcher"` et `bundle.windows.wix.version: "1.0.0.0"`.

## 3. Remplacer les icônes

Remplacez les icônes de votre application dans `src-tauri/icons/` (`icon.ico`, `icon.icns`, `icon.png`, `32x32.png`, `128x128.png`).

## 4. Tester l’interface en local *(optionnel)*

```bash
npm install
```

Pour un build/test local complet Tauri, assurez-vous d’avoir [Rust](https://rustup.rs/) installé. Sinon, passez directement à l’[Étape 3 : Déployer le Panel ou le Plugin](/fr/install/step3) — GitHub Actions compilera les binaires pour vous à l’étape 5 !
