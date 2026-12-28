---
title: Prérequis pour installer CentralCorp
description: Outils et hébergement requis pour installer le launcher Tauri v2, le panel Laravel 11 ou le plugin Azuriom CentralCorp.
---

# Prérequis

Avant de commencer, préparez les outils suivants selon votre déploiement.

## Pour personnaliser et compiler le Launcher

| Outil | Rôle | Lien |
|---|---|---|
| **Git** | Gestion de versions &amp; fork | [Télécharger Git](https://git-scm.com/downloads) |
| **GitHub Desktop** *(optionnel)* | Interface graphique Git | [Télécharger](https://desktop.github.com/) |
| **Visual Studio Code** | Édition des fichiers JSON/config | [Télécharger VS Code](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** | Scripts utilitaires &amp; aperçu | [Télécharger Node.js](https://nodejs.org/) |
| **Rust (`rustup`)** *(optionnel en local)* | Uniquement pour compiler localement (GitHub Actions s’en charge sinon) | [Installer Rust](https://rustup.rs/) |

## Pour le Panel autonome (`centralpanel-v2`)

- **PHP 8.2+** avec extensions vérifiées automatiquement par l’Installer (`pdo`, `mbstring`, `openssl`, `curl`, `zip`, `fileinfo`, `xml`, `ctype`, `json`, `bcmath`).
- **Base de données** MySQL / MariaDB (ou SQLite en test local).
- **Accès FTP/SFTP** ou gestionnaire de fichiers d’hébergement.
- **Nom de domaine / sous-domaine HTTPS** dédié.

## Pour le Plugin Azuriom (`centralcorp-panel-plugin`)

- Un site **Azuriom 1.1+** fonctionnel en HTTPS.
- Extensions recommandées sur Azuriom (optionnelles) : `filemanager` et `skin-api`.

## Comptes externes utiles (tous gratuits)

- [Compte GitHub](https://github.com/) *(obligatoire pour compiler le launcher via Actions)*
- [Discord Developer Portal](https://discord.com/developers/applications) *(optionnel, pour Discord RPC)*
- [CurseForge Developer Console](https://console.curseforge.com/) *(optionnel, pour le gestionnaire de mods/modpacks)*
- [Cloudflare Dashboard (R2)](https://dash.cloudflare.com/) *(optionnel, pour héberger les fichiers sur CDN)*
- [Portail Azure / Entra ID](https://portal.azure.com/) *(optionnel, pour l’authentification Microsoft / Hybride)*

Passez à l’[Étape 1 : GitHub &amp; Fork](/fr/install/step1).
