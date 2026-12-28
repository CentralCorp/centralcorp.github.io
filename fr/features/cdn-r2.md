---
title: "CDN Cloudflare R2 : bande passante & sync différentielle"
description: Configurez Cloudflare R2 pour héberger les fichiers du jeu (mods, packs, config) gratuitement jusqu’à 10 Go sans saturer la bande passante de votre hébergeur.
---

# CDN Cloudflare R2

Utiliser **[Cloudflare R2](https://developers.cloudflare.com/r2/)** évite de consommer la bande passante limitée d’un hébergement mutualisé lorsque vos joueurs téléchargent les mods et packages de vos instances.

![Configuration CDN Cloudflare R2](/img/v2/panel-cdn.png)

## 1. Offre gratuite Cloudflare R2

- **Stockage** : **10 Go** de volume stocké **simultanément** (si vous supprimez des fichiers ou purgez les orphelins, l’espace occupé redescend immédiatement).
- **Opérations Classe A** (écritures : `PUT`, `LIST`, `POST`) : **1 million / mois**.
- **Opérations Classe B** (lectures : `GET`, `HEAD`) : **10 millions / mois**.
- **Egress (bande passante sortante)** : **0 €** (illimité et gratuit chez Cloudflare R2).

## 2. Configurer R2 sur Cloudflare

1. Connectez-vous au **[Dashboard Cloudflare](https://dash.cloudflare.com/)** → **R2 Object Storage**.
2. Créez un **Bucket** (ex. `centralcorp-files`).
3. Activez l’accès public via un **domaine personnalisé** (recommandé, ex. `https://cdn.votresite.fr`) ou le sous-domaine `r2.dev` fourni par Cloudflare.
4. Dans **Manage R2 API Tokens**, créez un jeton avec permission **Object Read & Write** sur votre bucket et notez :
   - **S3 API Endpoint** : `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`
   - **Access Key ID**
   - **Secret Access Key**
5. Reportez ces valeurs dans **Joueurs & Jeu → CDN (R2)** (panel) ou **CDN (R2)** (plugin) :
   - `Region` : laissez `auto`
   - `Use path-style endpoint` : activé
   - `Public URL` : `https://cdn.votresite.fr` (sans slash final)
   - `Prefix` : ex. `mc` (optionnel)

## 3. Synchronisation & purge avec barre de progression

- Cliquez sur **Tester la connexion** pour vérifier les identifiants SigV4 (uniquement des clés HTTPS publiques sont autorisées contre le SSRF).
- **Synchroniser** : envoie uniquement les fichiers nouveaux/modifiés en parallèle (`curl_multi`, lots de 15 fichiers pour éviter tout timeout).
- **Purger les orphelins** : supprime en parallèle par lots les anciens fichiers qui n’existent plus sur l’instance avec une **barre de progression en temps réel**.
- **Fallback vers l’origine** : si désactivé, les fichiers non encore synchronisés ne sont pas servis par votre hébergement mutualisé afin de protéger votre bande passante.
