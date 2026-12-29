---
title: "Étape 3 : Installer le Panel ou le Plugin Azuriom"
description: Tutoriel pas à pas pour installer CentralCorp Panel v2 via l'Installer automatique ou le plugin Azuriom, plus l'installation d'API-Extender, Skin API et Skin3D Viewer.
---

# Étape 3 : Installer le Panel ou le Plugin Azuriom

Choisissez **UNE seule** des deux options ci-dessous :
- **Option A** : le **Panel autonome** (hébergé à part, gratuit).
- **Option B** : le **Plugin Azuriom** (directement dans votre site Azuriom, 3,99€).

---

## Option A : Installer le Panel autonome (`centralpanel-v2`)

1. Téléchargez `installer.zip` depuis la dernière release de **[CentralCorp/Installer](https://github.com/CentralCorp/Installer/releases/latest)**.
2. Envoyez et décompressez `installer.zip` dans le dossier web de votre **sous-domaine dédié** (ex. `https://panel.votresite.fr`).
3. Ouvrez `https://panel.votresite.fr` dans votre navigateur.
4. Choisissez votre langue en haut à droite (**Français**, English, Español, Deutsch, Русский).
5. L’installeur vérifie automatiquement PHP 8.2+ et télécharge la dernière version du panel.

![CentralCorp Installer vérifiant l’hébergement](/img/v2/fr/installer.webp)

6. Choisissez **SQLite** *(prêt à l’emploi)* ou **MySQL / MariaDB** *(non obligatoire, recommandé pour une installation pérenne)*.
7. Créez votre **premier compte Administrateur** (il possède tous les droits d'accès par défaut).

![Création du compte administrateur](/img/v2/fr/admincr.webp)

::: danger Pensez à la sécurité !
Une fois connecté, ouvrez votre profil en haut à droite et activez **l'A2F (Google Authenticator ou Microsoft Authenticator)**.
:::

### Installer les plugins Azuriom requis (si mode Azuriom ou Hybride)

Si vos joueurs se connectent avec leur compte **Azuriom** sur le Panel autonome, installez ces plugins **sur votre site Azuriom** :

1. Allez dans **Admin → Plugins** sur votre site Azuriom.
2. Recherchez et installez :
   - **[API-Extender](https://market.azuriom.com/resources/167)** *(obligatoire pour le mode Azuriom / Hybride sur le Panel autonome)* — générez une clé API dans les réglages d'API-Extender puis collez l'URL de votre site Azuriom et cette clé dans **Système → Configuration** sur le Panel CentralCorp.
   - **[Skin API](https://market.azuriom.com/resources/18)** *(recommandé pour afficher/changer les skins et capes)*.
   - **[Skin3D Viewer](https://market.azuriom.com/resources/148)** *(optionnel, pour le rendu 3D des skins)*.
3. Activez-les dans **Admin → Plugins**.

*(Si vous utilisez uniquement le mode **Microsoft**, vous n'avez besoin d'aucun de ces plugins Azuriom !)*

---

## Option B : Installer le Plugin Azuriom (`centralcorp-panel-plugin`)

1. Achetez et téléchargez le plugin (privé, **3,99€**) uniquement sur l’**[Azuriom Market](https://market.azuriom.com/resources/163)**.
2. Installez-le directement depuis **Admin → Plugins** sur Azuriom avec votre clé de site Azuriom.
3. Cliquez sur **Activer**.
4. **C'est tout !**
   - ❌ **Pas besoin** d'`API-Extender` (le plugin est déjà dans Azuriom).
   - ❌ **Pas besoin** de plugin externe `filemanager` (le gestionnaire de fichiers moderne est **déjà intégré** !).
5. *(Recommandé si vous utilisez les comptes Azuriom / Hybride)* : installez et activez **[Skin API](https://market.azuriom.com/resources/18)** et éventuellement **[Skin3D Viewer](https://market.azuriom.com/resources/148)** depuis **Admin → Plugins**.

---

Passez à l’[Étape 4 : Configurer votre serveur et vos instances](/fr/install/step4).
