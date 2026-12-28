---
title: "Panel autonome vs Plugin Azuriom : architecture complète"
description: Comparez CentralCorp Panel v2 (Laravel 11) et le plugin Azuriom v2.1 pour choisir la meilleure solution pour votre launcher Minecraft.
---

# Panel autonome & Plugin Azuriom

**CentralCorp** existe sous deux formes partageant la même API de launcher, la même parité fonctionnelle pour le jeu et les 5 langues (`FR`, `EN`, `ES`, `DE`, `RU`) :

- **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** — panel web Laravel 11 autonome (auto-hébergé via l’[Installer](/fr/install/step3)).
- **[CentralCorp Panel Plugin](https://github.com/CentralCorp/centralcorp-panel-plugin)** — plugin natif pour **Azuriom 1.1+** ([Azuriom Market](https://market.azuriom.com/resources/163)), **sans plugin API externe**.

## Tableau comparatif complet

| Fonctionnalité | Panel v2 (`centralpanel-v2`) | Plugin Azuriom (`v2.1.x`) |
|---|---|---|
| Hébergement séparé requis | Oui (sous-domaine ou serveur PHP 8.2+) | Non (installé dans Azuriom) |
| Plugin `API-extender` requis | Oui (uniquement si relié à Azuriom) | **Non** (API interne Azuriom) |
| Mode Microsoft seul (sans Azuriom) | ✅ Joueurs, rôles &amp; API Bearer intégrés | ✅ Compatible Hybride / Microsoft |
| Authentification Azuriom / Hybride | ✅ | ✅ |
| Multi-instances isolées | ✅ | ✅ |
| Loaders : Vanilla, Forge, Fabric, LegacyFabric, NeoForge, Quilt | ✅ | ✅ |
| RAM min/max, Java embarqué, vérif. fichiers &amp; arguments JVM | ✅ | ✅ |
| Gestionnaire de fichiers &amp; explorateur `Ignore` | ✅ Intégré | ✅ Intégré (+ `filemanager` optionnel) |
| Mods optionnels | ✅ | ✅ |
| CurseForge (recherche, versions, modpacks chunked, Murmur2, MAJ 1 clic) | ✅ | ✅ |
| Cloudflare R2 CDN (sync différentielle, upload/purge parallèles) | ✅ | ✅ |
| UI Studio 1:1 (Canva-like, multilingue, presets JSON, pages statiques) | ✅ | ✅ |
| Maintenance globale &amp; maintenance par instance | ✅ Menus séparés | ✅ |
| Whitelist par instance (joueurs &amp; rôles) | ✅ Dans *Instances* | ✅ Dans l’édition d’instance |
| Discord Rich Presence (global &amp; par instance) | ✅ | ✅ |
| Logs crash joueurs anonymisés (`CC-XXXX-XXXX`) | ✅ | ✅ |
| RBAC (rôles &amp; permissions panel) | ✅ Exclusif Panel | Géré par Azuriom |
| A2F panel (Google/Microsoft Auth QR code + codes de secours) | ✅ Exclusif Panel | Géré par Azuriom |
| Logs d’audit admin (IP click-to-reveal + purge auto) | ✅ Exclusif Panel | Géré par Azuriom |
| Module Actualités intégré | ✅ Exclusif Panel | Articles Azuriom natifs |
| Export / Import complet de configuration | ✅ | ✅ |

## Organisation des menus du Panel v2

Le panel sépare clairement les réglages **Globaux** des réglages **Par instance** :

- **Vue d’ensemble** : Dashboard (notes de version, statut).
- **Launcher & Contenu** :
  - **Instances** (onglets : *Instances*, *Loader*, *Mods optionnels*, *Ignore*, *Whitelist*, *Maintenance*)
  - **CurseForge** (recherche, mods/modpacks installés, détection externe)
  - **Gestionnaire de fichiers** (autonome)
  - **Interface** (onglets : *UI Studio*, *Arrière-plans*, *Actualités*)
- **Joueurs & Jeu** :
  - **Serveur & Config** (onglets : *Général*, *Serveur*, *Discord RPC*, *Maintenance globale*)
  - **CDN (R2)** (autonome)
  - **Joueurs** (onglets : *Joueurs*, *Rôles*)
- **Administration** *(Panel uniquement)* :
  - **Contrôle d’accès** (*Utilisateurs*, *Rôles du panel*)
  - **Logs & Support** (*Logs d’audit*, *Logs joueurs*)
  - **Système** (*Configuration &amp; Export/Import*, *Mises à jour &amp; Cache*)

![Tableau de bord CentralCorp Panel v2](/img/v2/panel-dashboard.png)

## Lequel choisir ?

- **Vous utilisez déjà Azuriom** et souhaitez tout centraliser au même endroit sans hébergement supplémentaire ni plugin API : choisissez le **Plugin Azuriom**.
- **Vous n’utilisez pas Azuriom** (mode Microsoft seul), ou vous voulez séparer l’hébergement des fichiers, le RBAC avancé, l’A2F dédiée et les logs d’audit : choisissez le **Panel v2 autonome**.

Passez à l’[installation étape par étape](/fr/install/prerequis).
