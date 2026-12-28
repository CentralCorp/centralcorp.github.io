---
title: "Discord Rich Presence (RPC)"
description: Créez votre application Discord sur le portail développeur et configurez un statut Discord Rich Presence global et par instance dans CentralCorp.
---

# Discord Rich Presence (RPC)

Affichez dynamiquement le statut de vos joueurs sur Discord (instance jouée, serveur, état du launcher, images personnalisées).

## 1. Créer l’application sur Discord

1. Rendez-vous sur le **[Discord Developer Portal](https://discord.com/developers/applications)**.
2. Cliquez sur **New Application**, donnez-lui le nom de votre serveur/launcher.
3. Dans **General Information**, copiez l’**Application ID** (Client ID).
4. Ouvrez **Rich Presence → Art Assets** et téléversez vos images (ex. `logo`, `survival`, `vanilla`). Notez exactement la **clé (nom)** de chaque image.

## 2. Configurer le RPC dans CentralCorp

1. Ouvrez **Serveur & Config → Discord RPC** (panel) ou **Discord RPC** (plugin).
2. Activez le RPC et collez votre **Application ID**.
3. Renseignez les textes (`Details`, `State`), les **clés d’image** (grande et petite image + textes au survol) et les boutons optionnels.
4. Utilisez le placeholder **`{instance}`** pour afficher automatiquement le nom de l’instance active.
5. *(Optionnel)* Surchargez les textes et clés d’image individuellement sur chaque instance.

::: tip Astuce
Après l’ajout d’une image dans *Art Assets* sur Discord, attendez quelques minutes que le CDN Discord la propage avant de tester.
:::
