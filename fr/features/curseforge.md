---
title: "CurseForge : gestionnaire de mods & modpacks"
description: Obtenez votre clé API CurseForge, installez mods et modpacks avec choix de version, réconciliation Murmur2 et mises à jour en un clic.
---

# Gestionnaire CurseForge (Mods & Modpacks)

CentralCorp intègre un gestionnaire **CurseForge** complet (disponible sur **Panel v2** et **Plugin Azuriom**), strictement scopé à l’instance active.

![Gestionnaire CurseForge CentralCorp](/img/v2/panel-curseforge.png)

## 1. Obtenir une clé API CurseForge

1. Rendez-vous sur la **[CurseForge Developer Console](https://console.curseforge.com/)**.
2. Créez un compte développeur (gratuit) et une organisation si nécessaire.
3. Générez une clé API (`$2a$10$...`).
4. Copiez-la intégralement (y compris le préfixe `$2a$10$`) et collez-la dans **CurseForge → Clé API** sur votre panel ou plugin.

::: warning Erreur HTTP 403 ?
Vérifiez que la clé API commence bien par `$2a$10$` et qu’aucun espace n’a été copié au début ou à la fin.
:::

## 2. Installer un mod (avec choix de version)

- La recherche filtre automatiquement selon la **version Minecraft** et le **loader** de l’instance active.
- Par défaut la dernière version compatible est sélectionnée, mais vous pouvez **choisir manuellement une version précise**.
- Compatible avec les IDs de fichiers CurseForge à 6, 7 et 8 chiffres (avec fallback automatique `mediafilez.forgecdn.net` / `edge.forgecdn.net` et vérification de signature ZIP `PK`).

## 3. Installer un modpack (en lots)

- Les gros modpacks (300 à 400+ mods) sont installés par lots (`prepare` → `install-batch` → `finalize`) pour éviter les timeouts des hébergements mutualisés.
- À la fin de l’installation, le résumé distingue clairement :
  - **Installés** : fichiers `.jar` valides téléchargés et enregistrés.
  - **Ignorés (non-.jar)** : dépendances de ressources/non-mods présentes dans le manifeste.
  - **Échecs** : erreurs réseau ou blocages développeur CurseForge (liste détaillée dépliable).

## 4. Mods externes, Murmur2 & mises à jour

- Les fichiers `.jar` déposés manuellement sont séparés des mods CurseForge.
- Le bouton de **réconciliation Murmur2** identifie automatiquement les mods externes existants pour les rattacher à CurseForge et activer les **mises à jour en un clic**.
- Les mods optionnels liés à CurseForge restent automatiquement synchronisés lors d’une mise à jour ou suppression.
