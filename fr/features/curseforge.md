---
title: "CurseForge : installer des mods et modpacks en quelques clics"
description: Guide débutant pour obtenir une clé API CurseForge gratuite, installer des mods ou gros modpacks et tout mettre à jour en 1 clic.
---

# Gestionnaire CurseForge (Mods & Modpacks)

Le gestionnaire **CurseForge** intégré (*Launcher & Contenu → CurseForge*) fonctionne exactement de la même manière sur le **Panel v2** et le **Plugin Azuriom**.

![Gestionnaire CurseForge CentralCorp](/img/v2/fr/panel-curseforge.webp)

## 1. Obtenir votre clé API gratuite (2 minutes)

1. Allez sur la **[CurseForge Developer Console](https://console.curseforge.com/)**.
2. Créez un compte développeur gratuit.
3. Cliquez sur **API Keys** et générez une nouvelle clé (elle commence toujours par **`$2a$10$`**).
4. Copiez la clé **en entier** (sans espace avant/après) et collez-la dans **CurseForge → Clé API**.

::: warning Erreur HTTP 403 ?
Vérifiez que la clé commence bien par `$2a$10$` et qu'il n'y a pas d'espace caché à la fin.
:::

## 2. Installer un mod (et choisir sa version)

1. Sélectionnez votre instance active en haut de la page.
2. Recherchez un mod (ex. *JEI*, *JourneyMap*, *Sodium*).
3. Seules les versions **compatibles** avec votre Minecraft et votre loader s'affichent.
4. Cliquez sur **Installer** pour prendre la dernière version, ou ouvrez la liste des versions pour en choisir une précise !

## 3. Installer un modpack complet (même 400+ mods)

Les gros modpacks sont installés **par petits lots** pour ne jamais faire planter votre hébergement web. À la fin, un résumé clair vous indique :
- **Installés** : les mods téléchargés et prêts à jouer.
- **Ignorés (non-.jar)** : fichiers non-mods ou ressources secondaires du pack.
- **Échecs** : mods bloqués au téléchargement externe par leur auteur (vous pouvez les ajouter à la main dans le gestionnaire de fichiers).

## 4. Mises à jour en 1 clic & mods externes

- Les fichiers `.jar` déposés à la main sont séparés des mods CurseForge.
- Cliquez sur **Réconcilier** (empreinte Murmur2) pour reconnaître automatiquement vos anciens mods et activer la **mise à jour en 1 clic**.
