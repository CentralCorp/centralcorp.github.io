---
title: "Auth-Guard : protéger votre serveur (anti-usurpation & launcher officiel)"
description: Guide simple et complet pour installer et configurer CentralCorp Auth-Guard sur votre panel/plugin, votre serveur Minecraft (Forge, Fabric, NeoForge, Velocity, Paper, BungeeCord) et votre launcher.
---

# CentralCorp Auth-Guard : guide débutant complet

**[CentralCorp Auth-Guard](https://github.com/CentralCorp/centralcorp-auth-guard)** est un système de sécurité qui vérifie automatiquement **deux choses** dès qu'un joueur essaie de rejoindre votre serveur Minecraft :

1. **Il utilise bien VOTRE launcher officiel** (pas un autre launcher ni une version modifiée).
2. **Il est bien propriétaire de son pseudo** (impossible de voler le pseudo d'un admin ou d'un autre joueur, même en mode hors-ligne / `online-mode=false` ou en mode Hybride !).

::: tip En termes simples
Imaginez un **ticket de cinéma unique** : à chaque connexion, votre launcher demande secrètement un billet signé à votre panel/plugin. Votre serveur Minecraft vérifie ce billet avant de laisser entrer le joueur. Sans billet valide (ou si le billet a déjà été utilisé), la porte reste fermée avec un message clair !
:::

![Configuration Auth-Guard dans le panel](/img/v2/fr/panel-auth-guard.webp)

---

## Étape 1 : Activer Auth-Guard dans le Panel ou le Plugin

1. Ouvrez **Serveur & Config → Auth-Guard** *(panel)* ou **Configuration → Auth-Guard** *(plugin Azuriom)*.
2. Activez l'interrupteur **Activer Auth-Guard**.
3. Choisissez le **Mode par défaut** :
   - **`Strict`** *(recommandé, valeur par défaut)* : bloque tout joueur qui ne vient pas du launcher officiel avec un ticket valide.
   - **`Permissive`** : laisse entrer les joueurs sans ticket tout en vérifiant ceux qui en ont un (utile pendant une transition / phase de test).
   - **`Off`** : désactive la protection.
4. *(Recommandé en mode Hybride)* Laissez cochée l'option **Bloquer les comptes Azuriom utilisant un pseudo Microsoft/Mojang officiel** : elle empêche un joueur Azuriom de choisir un pseudo déjà possédé par un vrai compte Microsoft !
5. *(Optionnel)* Renseignez une **Version minimale du launcher** (ex. `5.0.0`) pour obliger les joueurs à mettre à jour leur launcher avant de jouer.
6. Cliquez sur **Enregistrer**.

### Créer la clé de signature & le jeton serveur

1. Dans l'onglet **Clés de signature**, vérifiez qu'une clé **Active** est bien présente (sinon cliquez sur **Générer / Rotation**).
2. Dans l'onglet **Jetons serveur (Server Tokens)** :
   - Donnez un nom clair (ex. `Serveur Survie`).
   - Laissez les instances vides pour tout autoriser, ou sélectionnez uniquement l'instance concernée.
   - Cliquez sur **Créer** et **copiez immédiatement le jeton** (il ne sera plus réaffiché en entier !) :
     - Sur le **Panel v2**, il commence par **`cc_ag_...`**
     - Sur le **Plugin Azuriom**, il commence par **`ccag_srv_...`**

::: tip Mode par instance
Vous pouvez choisir un mode différent pour une instance précise (ex. `Strict` en Survie, `Permissive` sur un serveur de test) directement dans **Instances → Modifier l'instance → Mode Auth-Guard**.
:::

---

## Étape 2 : Télécharger le bon fichier `.jar`

Rendez-vous sur la page **[Releases de CentralCorp Auth-Guard](https://github.com/CentralCorp/centralcorp-auth-guard/releases)** et téléchargez **uniquement le fichier correspondant à votre serveur** :

| Type de serveur | Versions supportées | Fichier à télécharger | Où le placer ? |
|---|---|---|---|
| **Fabric** | `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-fabric-<version>-1.0.0.jar` | Dossier `mods/` du serveur **ET** du launcher |
| **NeoForge** | `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.5`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-neoforge-<version>-1.0.0.jar` | Dossier `mods/` du serveur **ET** du launcher |
| **Forge** | `1.7.10`, `1.12.2`, `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.21.1`, `1.21.4`, `1.21.8` | `centralcorp-auth-guard-forge-<version>-1.0.0.jar` | Dossier `mods/` du serveur **ET** du launcher |
| **Velocity** *(recommandé pour Paper)* | `3.3+ / 3.4` | `centralcorp-auth-guard-velocity-1.0.0.jar` | Dossier `plugins/` du proxy Velocity |
| **Paper** | `1.21+` | `centralcorp-auth-guard-paper-1.0.0.jar` | Dossier `plugins/` du serveur Paper |
| **BungeeCord** | `1.21` | `centralcorp-auth-guard-bungeecord-1.0.0.jar` | Dossier `plugins/` du proxy BungeeCord |

::: warning Important pour les serveurs moddés (Forge / Fabric / NeoForge)
N'oubliez pas de mettre le **même fichier `.jar`** à la fois :
- dans le dossier `mods/` de votre **serveur Minecraft**, **ET**
- dans le dossier `mods/` de votre instance dans le **Gestionnaire de fichiers du Panel/Plugin** (afin que les joueurs le téléchargent automatiquement).
:::

::: tip Vous utilisez Paper ?
Sur un serveur Paper seul, la vérification se fait juste après la connexion (le joueur est figé tant qu'il n'est pas validé). Pour un blocage **avant** même l'entrée dans le monde (sécurité maximale), placez un proxy **Velocity** devant Paper avec le plugin `centralcorp-auth-guard-velocity-1.0.0.jar`.
:::

---

## Étape 3 : Configurer le fichier `centralcorp-auth-guard.properties`

Démarrez le serveur une première fois pour générer le fichier de configuration, puis ouvrez-le :
- **Forge / Fabric / NeoForge** : `config/centralcorp-auth-guard.properties`
- **Velocity / Paper / BungeeCord** : `plugins/CentralCorpAuthGuard/centralcorp-auth-guard.properties` (ou `plugins/centralcorp-auth-guard/`)

Remplacez simplement les valeurs ci-dessous par les vôtres :

```properties
mode=STRICT
instance=survival
verify_url=https://panel.votresite.fr/utils/auth-guard/verify
jwks_url=https://panel.votresite.fr/utils/auth-guard/jwks
server_token=COLLEZ_VOTRE_JETON_ICI
min_launcher_version=5.0.0
allow_offline_fallback=true
clock_skew_seconds=5
connect_timeout_ms=3000
read_timeout_ms=5000
auth_timeout_seconds=8
fail_closed_on_error=true
```

### Explication simple de chaque ligne

| Ligne | Ce que ça veut dire en français simple |
|---|---|
| `mode` | `STRICT` (bloque les intrus) ou `PERMISSIVE` (test sans bloquer). |
| `instance` | Le **slug** exact de votre instance (ex. `survival`, visible dans *Instances*). |
| `verify_url` | Adresse de vérification affichée dans **Auth-Guard → Endpoints** (vérifiez bien le double slash **`https://`** !). |
| `jwks_url` | Adresse des clés publiques affichée au même endroit dans **Auth-Guard**. |
| `server_token` | Le jeton secret copié à l'étape 1 (`cc_ag_...` ou `ccag_srv_...`). |
| `min_launcher_version` | Version minimale du launcher autorisée (laissez vide pour ne pas filtrer). |
| `allow_offline_fallback` | `true` = si votre site web est brièvement en panne, le serveur peut vérifier les tickets grâce à la clé déjà mémorisée. |
| `auth_timeout_seconds` | Nombre de secondes attendues avant de déconnecter un joueur qui n'a pas répondu (8s recommandé). |
| `fail_closed_on_error` | `true` = en cas de doute ou d'erreur critique, on refuse l'entrée (plus sûr). |

Redémarrez ensuite votre serveur Minecraft : vous verrez dans la console un message indiquant que **CentralCorp Auth-Guard** est chargé !

---

## Étape 4 : Personnaliser les messages d'erreur affichés dans Minecraft

Au lieu d'un simple `"Disconnected"`, vous pouvez afficher un message clair et en français à vos joueurs directement dans `centralcorp-auth-guard.properties` :

```properties
use_server_kick_messages=true
kick_message_missing=Veuillez lancer le jeu depuis le launcher officiel. [{code}]
kick_message_timeout=Aucune réponse d'authentification reçue. Gardez le launcher ouvert et vérifiez que le mod est installé. [{code}]
kick_message_invalid=Authentification refusée ({code}). Relancez le jeu via le launcher officiel.
kick_message_expired=Votre ticket de connexion a expiré ({code}). Relancez le jeu via le launcher officiel.
kick_message_replayed=Ce ticket a déjà été utilisé ({code}). Gardez le launcher ouvert pour pouvoir vous reconnecter.
kick_message_outdated=Votre launcher n'est pas à jour ({code}). Mettez-le à jour vers la version {min_version} ou plus récente.
kick_message_manifest=Version non officielle du launcher détectée ({code}). Téléchargez la version officielle.
kick_message_panel_unreachable=Le service d'authentification est temporairement indisponible ({code}). Réessayez dans un instant.
kick_message_username_reserved=Ce pseudo appartient à un compte Microsoft officiel ({code}). Connectez-vous avec Microsoft ou changez de pseudo.
kick_message_banned=Votre compte est banni de ce serveur ({code}).
kick_message_maintenance=Le serveur est actuellement en maintenance ({code}).
kick_message_not_whitelisted=Votre compte n'est pas sur la whitelist de ce serveur ({code}).
```

**Variables utilisables automatiquement :**
- `{code}` : code technique court (utile pour le support)
- `{username}` : pseudo du joueur
- `{instance}` : identifiant de l'instance
- `{min_version}` : version minimale requise

---

## Astuce : permettre aux joueurs de quitter et revenir sans redémarrer Minecraft

Dans les **Paramètres du launcher** des joueurs, le serveur local de renouvellement automatique reste actif tant que le launcher est ouvert (ou en mode *Tout fermer*). Dès qu'un joueur se déconnecte et clique à nouveau sur *Rejoindre*, le mod demande automatiquement un **nouveau ticket frais** au launcher.

---

## Dépannage rapide (erreurs courantes)

| Message dans la console | Cause la plus fréquente | Solution |
|---|---|---|
| `panel_unreachable` / `Failed to select a proxy` | Faute de frappe dans `verify_url` (ex. `https:/` au lieu de `https://`) ou site inaccessible | Vérifiez qu'il y a bien **`https://`** et testez l'URL depuis votre hébergeur. |
| `missing_ticket` / `missing_ticket_timeout` | Le joueur n'utilise pas le launcher officiel, ou le mod client n'est pas dans `mods/` | Vérifiez que le `.jar` est bien dans `mods/` du launcher et relancez le jeu depuis celui-ci. |
| `ticket_replayed` | Le joueur a quitté et est revenu alors que son launcher s'était fermé juste après le lancement | Gardez le launcher ouvert en arrière-plan pour obtenir un nouveau ticket automatiquement. |
| `username_reserved_microsoft` | En mode Hybride, le compte Azuriom utilise un pseudo déjà pris par un vrai compte Microsoft | Le joueur doit soit se connecter avec son compte Microsoft, soit choisir un autre pseudo. |
| `uuid_mismatch` | Problème de mode `online-mode` / UUID entre le panel et le serveur | Vérifiez la dernière version du panel/plugin et que le compte Microsoft est bien configuré. |
| `token refusé` | Mauvais `server_token` copié | Générez un nouveau jeton dans **Auth-Guard → Jetons serveur** (`cc_ag_...` sur panel, `ccag_srv_...` sur plugin). |
