---
title: "Authentification, RBAC, A2F, Audit & Logs Joueurs"
description: Configurez l’authentification Azuriom/Microsoft/Hybride, la maintenance, le RBAC/A2F du panel et les logs crash anonymisés.
---

# Auth, Sécurité, RBAC, A2F & Logs

## 1. Modes d’authentification

CentralCorp propose 3 modes dynamiques :
- **Azuriom** : connexion avec le compte Azuriom du joueur (nativement sur le plugin, ou via `API-extender` sur le panel autonome).
- **Microsoft** : connexion officielle Microsoft Entra ID / Xbox Live / Minecraft.
- **Hybride (`both`)** : les joueurs choisissent entre Azuriom ou Microsoft sur le même écran.

### Configurer le Client ID Microsoft (Azure)

1. Ouvrez le **[Portail Microsoft Azure / Entra ID](https://portal.azure.com/)** → **App registrations** → **New registration**.
2. Choisissez les comptes pris en charge (*Personal Microsoft accounts* / *Multitenant + personal*).
3. Ajoutez l’URI de redirection adaptée et copiez l’**Application (client) ID**.
4. Collez ce Client ID dans les paramètres généraux de votre panel ou plugin.

## 2. Maintenance & Whitelist

- **Maintenance globale** (*Serveur & Config → Maintenance globale*) : bloque tout le launcher.
- **Maintenance par instance** (*Instances → Maintenance*) : bloque uniquement l’instance sélectionnée.
- Dans les deux cas, définissez un message personnalisé ainsi que les **rôles** et **pseudos** autorisés à contourner (*bypass*).
- **Whitelist** (*Instances → Whitelist*) : restreint l’accès d’une instance à une liste de joueurs ou de rôles.

## 3. RBAC, A2F & Logs d’audit *(Panel autonome uniquement)*

Sur le plugin Azuriom, les utilisateurs, rôles, A2F et journaux sont déjà gérés nativement par Azuriom. Sur **CentralCorp Panel v2**, vous disposez en plus de :

### Contrôle d’accès (RBAC)
Créez des utilisateurs panel, assignez des rôles personnalisés et cochez précisément leurs permissions (Dashboard, Instances, CurseForge, CDN, UI Studio, Logs joueurs, Utilisateurs, etc.). Le dernier administrateur est automatiquement protégé contre la suppression.

![Rôles et permissions RBAC](/img/v2/panel-rbac.png)

### Authentification à deux facteurs (A2F / TOTP)
Chaque utilisateur peut activer Google Authenticator ou Microsoft Authenticator par QR code dans son profil, avec codes de secours. Un administrateur peut aussi **imposer l’A2F** à certains utilisateurs ou la réinitialiser.

### Logs d’audit admin
Enregistre les actions administratives, l’utilisateur, la date et l’adresse IP (**masquée par défaut avec bouton click-to-reveal**). Une **durée de rétention configurable** purge automatiquement les anciens logs.

![Logs d’audit du panel](/img/v2/panel-audit-logs.png)

## 4. Logs crash joueurs anonymisés (`CC-XXXX-XXXX`)

Disponible sur **Panel v2** et **Plugin Azuriom** :
- Dans **Paramètres → Logs** du launcher, le joueur visualise ses logs launcher + Minecraft avec **masquage automatique** (tokens, JWT, UUID, pseudos, e-mails, IP, chemins locaux).
- Lorsqu’il clique sur **Envoyer les logs**, le fichier est envoyé de façon sécurisée (via Rust, sans erreur CORS) et ré-anonymisé côté serveur.
- Un identifiant unique (ex. `CC-8F3K-92M1`) s’affiche : le joueur peut le copier et l’envoyer dans un ticket Discord.
- L’administrateur retrouve instantanément le log dans **Logs & Support → Logs joueurs** (recherche par ID, téléchargement `.txt`, suppression et purge).

![Logs joueurs anonymisés](/img/v2/panel-player-logs.png)
