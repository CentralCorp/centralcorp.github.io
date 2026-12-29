---
title: "Authentification, RBAC, A2F, Maintenance & Logs"
description: Guide simple pour configurer la connexion Azuriom/Microsoft/Hybride, la maintenance avec joueurs Microsoft, le RBAC/A2F du panel et les logs anonymisés.
---

# Auth, Sécurité, RBAC, A2F & Logs

## 1. Choisir comment vos joueurs se connectent

Dans les paramètres généraux, CentralCorp propose **3 modes** :
- **Azuriom** : les joueurs utilisent le compte de votre site Azuriom *(natif dans le plugin, ou via [API-Extender](https://market.azuriom.com/resources/167) dans le panel autonome)*.
- **Microsoft** : les joueurs utilisent leur vrai compte Minecraft/Microsoft officiel.
- **Hybride (`both`)** : les deux boutons apparaissent ensemble pour laisser le choix aux joueurs.

### Activer la connexion Microsoft (gratuit sur Azure)

1. Connectez-vous au **[Portail Microsoft Azure](https://portal.azure.com/)** → **App registrations** → **New registration**.
2. Choisissez *Personal Microsoft accounts* (ou *Multitenant + personal*).
3. Copiez l'**Application (client) ID**.
4. Collez-le dans les **Paramètres généraux** de votre panel ou plugin.

### Protéger votre serveur contre les faux launchers & vols de pseudo

Activez **[CentralCorp Auth-Guard](/fr/features/auth-guard)** pour bloquer tout joueur qui n'utilise pas votre launcher officiel ou qui tente de prendre le pseudo Microsoft d'un autre joueur en mode Hybride !

## 2. Maintenance globale, Maintenance par instance & Whitelist

- **Maintenance globale** (*Serveur & Config → Maintenance globale*) : ferme tout le launcher avec un message personnalisé.
- **Maintenance par instance** (*Instances → Maintenance*) : ferme uniquement une instance précise.
- **Whitelist** (*Instances → Whitelist*) : autorise uniquement certains joueurs ou rôles (portée **Instance** ou **Globale**).
- Sur le **panel** comme sur le **plugin**, vous pouvez cocher directement :
  - les **rôles** (panel ou Azuriom),
  - les **joueurs Microsoft enregistrés** (avec recherche),
  - les **utilisateurs Azuriom**,
  - ou saisir un **pseudo / rôle manuellement**.

![Maintenance globale avec sélection des joueurs Microsoft](/img/v2/fr/panel-security.webp)

![Gestion des joueurs Microsoft](/img/v2/fr/panel-players.webp)

## 3. Sécurité avancée du Panel *(Panel autonome uniquement)*

*(Sur le plugin Azuriom, les comptes staff, rôles, A2F et journaux sont déjà gérés par Azuriom.)*

### Rôles & permissions (RBAC)
Créez des comptes pour vos modérateurs ou développeurs et cochez **exactement** ce qu'ils ont le droit de voir ou modifier (Instances, CurseForge, CDN, UI Studio, Logs joueurs, etc.). Le dernier administrateur ne peut pas être supprimé par erreur.

![Rôles et permissions RBAC](/img/v2/fr/panel-rbac.webp)

### Double authentification (A2F / TOTP)
Chaque membre de l'équipe peut activer **Google Authenticator** ou **Microsoft Authenticator** en scannant un QR code dans son profil (avec codes de secours). Un admin peut aussi **rendre l'A2F obligatoire** pour certains comptes.

### Logs d'audit admin
Chaque action importante est enregistrée (qui, quand, quoi) avec l'adresse IP **cachée par défaut** (bouton pour l'afficher) et une **purge automatique** après X jours.

![Logs d’audit du panel](/img/v2/fr/panel-audit-logs.webp)

## 4. Logs de crash joueurs anonymisés (`CC-XXXX-XXXX`)

Disponible sur **Panel v2** et **Plugin Azuriom** :
- Dans **Paramètres → Logs** du launcher, le joueur voit ses logs avec **toutes les infos privées remplacées par `***`** (tokens, UUID, pseudos, e-mails, IP, chemins Windows/Linux/macOS).
- En cliquant sur **Envoyer les logs**, un code unique (ex. `CC-8F3K-92M1`) s'affiche.
- Le joueur vous donne simplement ce code dans un ticket Discord et vous retrouvez son rapport dans **Logs joueurs** !

![Logs joueurs anonymisés](/img/v2/fr/panel-player-logs.webp)
