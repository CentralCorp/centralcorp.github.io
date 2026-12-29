---
title: Prérequis et dépendances Azuriom
description: Liste simple des outils, hébergements et plugins Azuriom (API-Extender, Skin API, Skin3D Viewer) nécessaires pour installer CentralCorp.
---

# Prérequis (expliqués simplement)

Avant de commencer, voici exactement ce qu'il faut préparer. **Pas de panique** : vous n'avez pas besoin de savoir coder pour tout installer !

## 1. Pour préparer votre Launcher (sur votre PC)

| Outil | À quoi il sert ? | Lien |
|---|---|---|
| **Compte GitHub** | Sauvegarde votre projet et **compile le launcher automatiquement** (gratuit) | [Créer un compte GitHub](https://github.com/) |
| **Git** *(ou GitHub Desktop)* | Permet de récupérer et envoyer vos modifications | [Git](https://git-scm.com/downloads) / [GitHub Desktop](https://desktop.github.com/) |
| **Visual Studio Code** | Éditeur simple pour modifier 2-3 fichiers texte (nom, logo, URL) | [Télécharger VS Code](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** *(optionnel)* | Utile uniquement si vous testez le launcher en local | [Télécharger Node.js](https://nodejs.org/) |
| **Rust** *(optionnel)* | Inutile si vous laissez GitHub compiler votre launcher | [Installer Rust](https://rustup.rs/) |

## 2. Pour le Panel autonome (`centralpanel-v2`)

- Un hébergement web avec **PHP 8.2+** (extensions standard vérifiées automatiquement par l’Installer).
- Une **base de données SQLite** *(fonctionne immédiatement, rien à configurer)* **ou MySQL / MariaDB** *(non obligatoire, mais recommandé pour une installation pérenne)*.
- Un **nom de domaine ou sous-domaine en HTTPS** (ex. `https://panel.votresite.fr`).
- Un accès **FTP/SFTP** (ex. FileZilla) ou le gestionnaire de fichiers de votre hébergeur.

::: info Plus besoin de plugin FileManager externe !
Le gestionnaire de fichiers est désormais **intégré directement** dans le Panel v2 ET dans le Plugin Azuriom.
:::

## 3. Plugins Azuriom requis / recommandés

### Si vous utilisez le **Panel autonome** avec l'authentification **Azuriom** ou **Hybride** :

| Plugin Azuriom | Statut | Rôle | Lien |
|---|---|---|---|
| **API-Extender** | **Obligatoire** | Permet au Panel autonome de récupérer la liste de vos joueurs et rôles Azuriom | [Télécharger API-Extender](https://market.azuriom.com/resources/167) |
| **Skin API** | **Recommandé** | Permet aux joueurs de gérer et afficher leur skin/cape | [Télécharger Skin API](https://market.azuriom.com/resources/18) |
| **Skin3D Viewer** | **Optionnel** | Affiche les skins en 3D animée (compatible Skin API) | [Télécharger Skin3D Viewer](https://market.azuriom.com/resources/148) |

### Si vous utilisez le **Plugin Azuriom** (`centralcorp-panel-plugin`) :

- Un site **Azuriom 1.1+** fonctionnel en **HTTPS**.
- **API-Extender n'est PAS nécessaire** (le plugin parle déjà directement à Azuriom).
- **`filemanager` n'est PAS nécessaire** (le gestionnaire de fichiers est intégré !).
- **Skin API** ([lien](https://market.azuriom.com/resources/18)) + **Skin3D Viewer** ([lien](https://market.azuriom.com/resources/148)) sont recommandés si vous utilisez le mode **Azuriom** ou **Hybride**.

## 4. Services gratuits optionnels (selon vos besoins)

- [Discord Developer Portal](https://discord.com/developers/applications) — pour afficher le jeu dans le statut Discord des joueurs (RPC).
- [CurseForge Developer Console](https://console.curseforge.com/) — pour installer des mods et modpacks en 1 clic.
- [Cloudflare Dashboard (R2)](https://dash.cloudflare.com/) — pour héberger vos fichiers gratuitement jusqu'à 10 Go sans utiliser la bande passante de votre hébergeur.
- [Portail Azure / Entra ID](https://portal.azure.com/) — uniquement si vous activez la connexion **Microsoft** ou **Hybride**.

Passez à l’[Étape 1 : GitHub &amp; Fork](/fr/install/step1).
