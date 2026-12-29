---
title: "CDN Cloudflare R2 : ne plus saturer votre hébergement"
description: Guide simple pas à pas pour héberger vos mods et fichiers gratuitement jusqu'à 10 Go sur Cloudflare R2.
---

# CDN Cloudflare R2 (expliqué simplement)

Quand 50 joueurs téléchargent un modpack de 500 Mo depuis un petit hébergement web, votre bande passante part très vite. **[Cloudflare R2](https://developers.cloudflare.com/r2/)** règle ce problème **gratuitement** : vos joueurs téléchargent à pleine vitesse depuis le réseau mondial de Cloudflare !

![Configuration CDN Cloudflare R2](/img/v2/fr/panel-cdn.webp)

## 1. Ce qui est gratuit chez Cloudflare R2

- **Stockage** : **10 Go** stockés en même temps (si vous supprimez des fichiers, la place redescend immédiatement).
- **Écritures (Classe A)** : **1 million / mois** (largement suffisant pour des centaines de synchros).
- **Lectures (Classe B)** : **10 millions / mois**.
- **Bande passante sortante (téléchargements joueurs)** : **0 € (illimité)**.

## 2. Configurer R2 en 5 étapes simples

1. Créez un compte sur **[Cloudflare](https://dash.cloudflare.com/)** → menu **R2 Object Storage**.
2. Cliquez sur **Create Bucket** et donnez-lui un nom simple (ex. `centralcorp-files`).
3. Dans l'onglet **Settings** du bucket, activez l'accès public via un **domaine personnalisé** (ex. `https://cdn.votresite.fr`, recommandé) ou l'URL `r2.dev`.
4. Retournez sur la page R2 → **Manage R2 API Tokens** → **Create API Token** avec la permission **Object Read & Write** sur votre bucket.
5. Copiez les 3 informations dans **CDN (R2)** sur votre panel ou plugin :
   - **Endpoint S3** : `https://<VOTRE_ID>.r2.cloudflarestorage.com`
   - **Access Key ID**
   - **Secret Access Key**
   - **Region** : laissez `auto`
   - **Public URL** : `https://cdn.votresite.fr` (sans `/` à la fin)

## 3. Envoyer et nettoyer vos fichiers

- **Tester la connexion** : vérifie instantanément que vos clés fonctionnent.
- **Synchroniser** : envoie **uniquement les fichiers nouveaux ou modifiés**, en parallèle (très rapide !).
- **Purger les orphelins** : supprime les vieux fichiers qui n'existent plus sur votre instance, avec une **barre de progression en direct**.
- **Fallback vers l'origine** : laissez **désactivé** si vous voulez que 100 % des téléchargements passent par R2 sans jamais toucher à votre hébergement.
