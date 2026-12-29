---
title: "Étape 4 : Configuration pas à pas"
description: Guide simple avec captures d'écran pour configurer vos instances, le Loader (Vanilla/Forge/Fabric/LegacyFabric/NeoForge/Quilt), vos fichiers, Ignore, la Whitelist, la Maintenance et Auth-Guard.
---

# Étape 4 : Configuration pas à pas

Une fois connecté à votre **Panel** (ou à votre **Plugin Azuriom**), suivez ces étapes dans l'ordre. **Les menus et les textes sont désormais identiques sur les deux !**

## 1. Créer et modifier une instance

Allez dans **Instances**. Une instance = un serveur ou un modpack (ex. *Survival Modded*, *Vanilla+*).

![Gestion des instances CentralCorp](/img/v2/fr/panel-instances.webp)

Cliquez sur **Modifier** pour régler le nom, l'icône, l'image de fond, le serveur Minecraft associé, la connexion automatique (`Auto-connect`) et le **mode Auth-Guard** propre à cette instance :

![Modifier une instance](/img/v2/fr/panel-instance-edit.webp)

::: tip Sélecteur d'instance active
En haut de l'écran, vous pouvez choisir l'instance sur laquelle vous travaillez avant d'aller dans *Loader*, *Mods optionnels*, *Ignore*, *Whitelist* ou *Maintenance*.
:::

## 2. Régler la version Minecraft, le Loader, Java et la RAM

Ouvrez l'onglet **Loader** :
- **Version de Minecraft** : ex. `1.20.1`, `1.21.1`, `1.12.2`.
- **Type de Loader** :
  - **`Vanilla`** : sans mods (les réglages de build se masquent automatiquement).
  - **`Forge`**, **`Fabric`**, **`NeoForge`**, **`Quilt`** : choisissez la version de build dans la liste déroulante.
  - **`LegacyFabric`** : **fonctionne uniquement pour Minecraft `1.13.2` et plus ancien** (ex. `1.8.9`, `1.12.2`). Pour `1.20.1` ou plus récent, utilisez **Fabric**.
- **Version Java** : laissez vide pour la détection automatique, ou forcez `8`, `17` ou `21`.
- **RAM min / max** : ex. `2048` / `4096` Mo (ou `4096` / `8192` pour un gros modpack).
- **Java embarqué** : laisse le launcher télécharger la bonne version de Java tout seul pour le joueur.
- **Vérification stricte des fichiers** : empêche les joueurs d'ajouter des mods de triche.

![Configuration du Loader et de la RAM](/img/v2/fr/panel-loader.webp)

## 3. Envoyer vos fichiers & configurer `Ignore`

Ouvrez le **Gestionnaire de fichiers** (déjà intégré, sans plugin externe !) pour envoyer vos dossiers `mods/`, `config/`, `resourcepacks/`, `shaderpacks/`.

Ensuite, dans l'onglet **Ignore**, parcourez les fichiers de l'instance et cliquez sur :
- **Sélectionner** pour **exclure** un fichier de la synchronisation (ex. `options.txt` ou `shaderpacks` pour que les joueurs gardent leurs réglages graphiques).
- **Désélectionner** pour le réintégrer.

![Explorateur de fichiers Ignore](/img/v2/fr/panel-ignore.webp)

## 4. Configurer la Whitelist

Allez dans **Instances → Whitelist** :
1. Activez l'interrupteur **Activer la whitelist pour cette instance**.
2. Choisissez la **Portée** : uniquement l'**Instance active** ou **Globale** (toutes les instances).
3. Ajoutez qui vous voulez de 4 façons :
   - **Pseudos manuels** (séparés par des virgules ou retours à la ligne).
   - **Rôles manuels**.
   - **Joueurs Microsoft** enregistrés (cases à cocher avec recherche).
   - **Utilisateurs & rôles Azuriom** (natifs dans le plugin, ou via API-Extender dans le panel).

![Gestion de la Whitelist](/img/v2/fr/panel-whitelist.webp)

## 5. Maintenance globale vs Maintenance par instance

- **Maintenance par instance** (*Instances → Maintenance*) : ferme **une seule instance** (pratique pour mettre à jour un serveur sans bloquer les autres).
- **Maintenance globale** (*Serveur & Config → Maintenance globale*) : ferme **tout le launcher**.

Dans les deux cas, vous pouvez :
- écrire un message personnalisé,
- cocher les **rôles** autorisés à passer (*bypass*),
- cocher directement les **joueurs Microsoft** ET les **utilisateurs Azuriom** (ou saisir un pseudo manuellement).

![Maintenance par instance avec sélection des joueurs Microsoft](/img/v2/fr/panel-maintenance.webp)

## 6. Protéger votre serveur avec Auth-Guard

Avant d'ouvrir au public, activez **[Auth-Guard](/fr/features/auth-guard)** pour garantir que personne ne peut usurper un pseudo ni contourner votre launcher officiel !

## 7. Guides complémentaires

- [UI Studio (personnaliser tout le launcher sans coder)](/fr/features/ui-studio)
- [CurseForge (installer des mods et modpacks en 1 clic)](/fr/features/curseforge)
- [CDN Cloudflare R2 (téléchargements rapides et gratuits)](/fr/features/cdn-r2)
- [Auth, RBAC, A2F & Logs anonymisés](/fr/features/auth-and-security)
- [Discord Rich Presence](/fr/features/discord-rpc)

Quand tout est prêt, passez à l’[Étape 5 : Compiler et distribuer votre Launcher](/fr/install/step5).
