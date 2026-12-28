---
title: "Étape 4 : Configuration complète"
description: Configurez les instances, loaders (Vanilla/Forge/Fabric/NeoForge/Quilt), fichiers, explorateur Ignore, mods optionnels, whitelist et maintenance.
---

# Étape 4 : Configuration complète

Une fois connecté au panel (ou au plugin Azuriom), configurez vos instances et vos services.

## 1. Multi-instances & sélecteur actif

Dans **Launcher & Contenu → Instances**, créez autant d’instances que souhaité (ex. *Survival Modded*, *Vanilla+*). Utilisez le **sélecteur d’instance active** en haut du panel pour basculer entre vos instances avant de modifier leur Loader, leurs mods optionnels, leurs fichiers ignorés, leur whitelist ou leur maintenance.

![Gestion des instances CentralCorp](/img/v2/panel-instances.png)

## 2. Loader, Vanilla, Java & RAM

Dans l’onglet **Loader** de l’instance active :
- Choisissez la **version Minecraft** (ex. `1.20.1`, `1.21.1`).
- Choisissez le **type de loader** :
  - **`Vanilla`** — masque automatiquement les champs de build et désactive le loader.
  - **`Forge`**, **`Fabric`**, **`LegacyFabric`**, **`NeoForge`**, **`Quilt`** — sélectionnez la version exacte du build.
- Définissez la **RAM min / max** par défaut, la **version Java** souhaitée, l’option **Java embarqué**, la **vérification d’intégrité des fichiers**, ainsi que les **arguments JVM / jeu**.

![Configuration du Loader et de la RAM](/img/v2/panel-loader.png)

## 3. Gestionnaire de fichiers & explorateur `Ignore`

Placez vos dossiers `mods/`, `config/`, `resourcepacks/`, `shaderpacks/` dans le **Gestionnaire de fichiers** (autonome dans *Launcher & Contenu*).

Dans l’onglet **Ignore**, parcourez directement les dossiers/fichiers de l’instance active grâce à l’explorateur intégré : cliquez sur **Sélectionner** pour exclure un chemin de la synchronisation (ex. `options.txt`, `shaderpacks`), ou sur **Désélectionner** pour le réintégrer. Vous pouvez appliquer la règle à l’instance active ou en global (panel).

![Explorateur de fichiers Ignore](/img/v2/panel-ignore.png)

## 4. Mods optionnels

Dans **Mods optionnels**, choisissez les mods que les joueurs peuvent activer/désactiver librement dans les paramètres du launcher (avec nom, description, recommandation et image).

## 5. Whitelist & Maintenance (Globale vs Par instance)

- **Whitelist** : située dans **Instances → Whitelist** (liée à l’instance active).
- **Maintenance par instance** : située dans **Instances → Maintenance** — bloque uniquement l’instance choisie avec message et liste de bypass (rôles/utilisateurs).
- **Maintenance globale** : située dans **Serveur & Config → Maintenance globale** — bloque l’ensemble du launcher.

![Maintenance par instance](/img/v2/panel-maintenance.png)

## 6. Poursuivre avec les guides avancés

- [UI Studio (personnalisation complète sans code)](/fr/features/ui-studio)
- [CurseForge (mods, modpacks & mises à jour)](/fr/features/curseforge)
- [Cloudflare R2 CDN (optimiser la bande passante)](/fr/features/cdn-r2)
- [Auth Azuriom/Microsoft/Hybride, RBAC, A2F & Logs](/fr/features/auth-and-security)
- [Discord Rich Presence](/fr/features/discord-rpc)

Quand tout est prêt, passez à l’[Étape 5 : Compilation & Distribution](/fr/install/step5).
