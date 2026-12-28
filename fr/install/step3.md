---
title: "Étape 3 : Déployer le Panel ou le Plugin Azuriom"
description: Installez CentralCorp Panel v2 via l’Installer automatique (PHP 8.2+) ou installez le plugin natif Azuriom v2.1 sans API-extender.
---

# Étape 3 : Installer le Panel ou le Plugin Azuriom

Choisissez **Option A** (Panel autonome) **ou** **Option B** (Plugin Azuriom).

## Option A : Panel autonome (`centralpanel-v2`) via l’Installer

1. Téléchargez `installer.zip` depuis la dernière release de [CentralCorp/Installer](https://github.com/CentralCorp/Installer/releases/latest).
2. Envoyez et extrayez `installer.zip` dans le dossier web d’un **hébergement ou sous-domaine dédié** (ex. `https://panel.votresite.fr`), en **PHP 8.2+**.
3. Ouvrez l’URL dans votre navigateur : choisissez la langue de l’installeur (**English par défaut**, Français, Español, Deutsch, Русский).
4. L’installeur vérifie PHP, les extensions, les permissions et télécharge automatiquement la dernière release compatible de `centralpanel-v2`.

![CentralCorp Installer vérifiant l’hébergement](/img/installer.png)

5. Renseignez la base de données MySQL/MariaDB et créez votre premier compte **Administrateur** (il possède tous les droits RBAC par défaut).

![Création du compte administrateur](/img/admincr.png)

::: danger Sécurité
Activez l’**A2F (Google/Microsoft Authenticator)** dans votre profil panel juste après la première connexion.
:::

## Option B : Plugin Azuriom (`centralcorp-panel-plugin`)

1. Installez le plugin depuis l’[Azuriom Market](https://market.azuriom.com/resources/163) (ou déposez l’archive release de [centralcorp-panel-plugin](https://github.com/CentralCorp/centralcorp-panel-plugin) dans `plugins/centralcorp`).
2. Activez-le dans **Admin → Plugins** sur votre site **Azuriom 1.1+**.
3. Aucun plugin `API-extender` n’est nécessaire : le plugin utilise directement l’authentification, les rôles, la monnaie, les serveurs et la maintenance d’Azuriom.
4. *(Optionnel)* Installez les plugins Azuriom `filemanager` et `skin-api` pour enrichir la gestion des fichiers et des skins.

Passez à l’[Étape 4 : Configuration complète](/fr/install/step4).
