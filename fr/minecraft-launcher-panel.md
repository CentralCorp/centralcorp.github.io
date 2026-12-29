---
title: "Panel autonome vs Plugin Azuriom : lequel choisir ?"
description: Comparez en détail CentralCorp Panel v2 et le plugin Azuriom (gestionnaire de fichiers intégré, dépendances Azuriom, Whitelist, Maintenance, Auth-Guard et parité 1:1).
---

# Panel autonome vs Plugin Azuriom

**CentralCorp** vous propose exactement les mêmes outils de gestion de launcher sous deux formes au choix :

- **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** — un site d'administration **gratuit et autonome** à installer sur votre hébergement (via l’[Installer automatique](/fr/install/step3)).
- **CentralCorp Panel Plugin** — un plugin **privé et payant (3,99€)** qui s'intègre directement dans votre site **Azuriom 1.1+**, disponible uniquement sur l’[Azuriom Market](https://market.azuriom.com/resources/163).

Les deux proposent aujourd'hui **la même mise en page, les mêmes textes, les mêmes traductions (FR, EN, ES, DE, RU)** et un **gestionnaire de fichiers intégré** (vous n'avez **plus besoin** d'installer un plugin externe `filemanager` !).

![Tableau de bord CentralCorp Panel v2](/img/v2/fr/panel-dashboard.webp)

## Tableau comparatif complet

| Fonctionnalité | Panel v2 (`centralpanel-v2`) | Plugin Azuriom (`v2.1.32+`) |
|---|---|---|
| Hébergement web séparé requis | Oui (PHP 8.2+ ou sous-domaine) | Non (installé dans Azuriom) |
| **Plugin `filemanager` externe requis** | **Non (intégré)** | **Non (intégré)** |
| **Plugin `API-Extender` requis** | **Oui** *(uniquement si mode Azuriom / Hybride)* | **Non** (API native Azuriom) |
| **Skin API / Skin3D Viewer** | Recommandé *(si Azuriom / Hybride)* | Recommandé *(si Azuriom / Hybride)* |
| Authentification Microsoft seule | ✅ Comptes, rôles & API intégrés | ✅ Compatible |
| Authentification Azuriom ou Hybride | ✅ (avec `API-Extender`) | ✅ (natif sans plugin API) |
| Multi-instances isolées | ✅ | ✅ |
| Loaders : Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge, Quilt | ✅ | ✅ |
| Gestionnaire de fichiers + explorateur `Ignore` | ✅ Intégré | ✅ Intégré |
| **Whitelist** (globale / instance, ajout manuel, **joueurs Microsoft**, rôles) | ✅ | ✅ *(identique, avec utilisateurs/rôles Azuriom natifs)* |
| **Maintenance globale & par instance** (avec **joueurs Microsoft** cochables) | ✅ | ✅ *(identique, avec utilisateurs/rôles Azuriom natifs)* |
| **Auth-Guard** (mode **`Strict`** par défaut, clés Ed25519, tokens serveur) | ✅ | ✅ |
| **CurseForge** (mods, modpacks, choix de version, réconciliation Murmur2) | ✅ | ✅ |
| **Cloudflare R2 CDN** (sync différentielle & purge avec progression) | ✅ | ✅ |
| **UI Studio 1:1** (sans coder, 5 langues, presets JSON, pages statiques) | ✅ | ✅ |
| **Discord Rich Presence** (global & par instance) | ✅ | ✅ |
| **Logs crash joueurs anonymisés** (`CC-XXXX-XXXX`) | ✅ | ✅ |
| **RBAC** (rôles/permissions du panel) | ✅ Exclusif Panel | Géré par Azuriom |
| **A2F Google/Microsoft Auth** (QR code) | ✅ Exclusif Panel | Géré par Azuriom |
| **Logs d’audit admin** (IP masquée + purge auto) | ✅ Exclusif Panel | Géré par Azuriom |
| **Actualités intégrées** | ✅ Exclusif Panel | Articles Azuriom natifs |

## Plugins Azuriom à connaître (selon votre choix)

| Plugin Azuriom | Lien officiel | Utilité | Obligatoire ? |
|---|---|---|---|
| **CentralCorp Panel Plugin** *(3,99€)* | [Azuriom Market #163](https://market.azuriom.com/resources/163) | Intègre tout le panel directement dans Azuriom | Uniquement si vous choisissez le **Plugin** |
| **API-Extender** | [Azuriom Market #167](https://market.azuriom.com/resources/167) | Permet au **Panel autonome** de lire les comptes, rôles et pseudos Azuriom | **Oui** pour le **Panel autonome** en mode **Azuriom** ou **Hybride**. *Inutile pour le Plugin.* |
| **Skin API** | [Azuriom Market #18](https://market.azuriom.com/resources/18) | Permet aux joueurs de changer et d'afficher leur skin/cape Minecraft | **Recommandé** en mode **Azuriom** ou **Hybride** (panel et plugin) |
| **Skin3D Viewer** | [Azuriom Market #148](https://market.azuriom.com/resources/148) | Ajoute un aperçu 3D animé des skins compatible avec Skin API | **Optionnel** (recommandé en complément de Skin API) |
| ~~`filemanager`~~ | *(plus nécessaire)* | Remplacé par le gestionnaire de fichiers **directement intégré** | **Non — plus requis !** |

## Quel choix faire ?

- **Vous avez déjà un site Azuriom et voulez tout au même endroit ?** → Choisissez le **Plugin Azuriom** (pas besoin d'API-Extender ni d'hébergement séparé).
- **Vous n'utilisez pas Azuriom (mode Microsoft seul)** ou vous préférez séparer le panel avec **RBAC**, **A2F dédiée** et **logs d'audit** ? → Choisissez le **Panel v2 autonome**.

Passez aux [Prérequis et dépendances détaillées](/fr/install/prerequis).
