---
title: "Discord Rich Presence (RPC)"
description: Guide simple pour afficher votre serveur et l'instance jouée dans le statut Discord de vos joueurs.
---

# Discord Rich Presence (RPC)

Affichez automatiquement **« Joue à MonServeur — Survival Modded »** sur le profil Discord de vos joueurs, avec votre logo et des boutons cliquables !

![Configuration Discord Rich Presence](/img/v2/fr/panel-rpc.webp)

## 1. Créer votre application Discord (gratuit)

1. Rendez-vous sur le **[Discord Developer Portal](https://discord.com/developers/applications)**.
2. Cliquez sur **New Application** et tapez le nom de votre serveur.
3. Dans **General Information**, copiez l'**Application ID** (une longue suite de chiffres).
4. Allez dans **Rich Presence → Art Assets** et envoyez vos images (ex. `logo`, `survival`). Notez bien le **nom exact** de chaque image.

## 2. Régler dans CentralCorp (Panel ou Plugin)

1. Ouvrez **Serveur & Config → Discord RPC** *(panel)* ou **Configuration → Discord RPC** *(plugin)*.
2. Activez le RPC et collez l'**Application ID**.
3. Écrivez vos textes (`Détails`, `État`). Astuce : écrivez **`{instance}`** pour afficher automatiquement le nom du serveur lancé par le joueur !
4. Indiquez le **nom exact** de vos images (grande et petite) et vos boutons (ex. *Rejoindre le Discord*, *Site web*).
5. Cliquez sur **Enregistrer**.

::: tip L'image n'apparaît pas encore ?
Discord met parfois 5 à 10 minutes à afficher une nouvelle image envoyée dans *Art Assets*.
:::
