---
title: Launcher Minecraft gratuit avec panel web
description: Découvrez ce qui est gratuit dans CentralCorp (Launcher Tauri v2, Panel v2, Installer) et les licences de chaque composant.
---

# Launcher Minecraft gratuit avec panel web

Les dépôts officiels de **CentralCorp** sont téléchargeables gratuitement, sans abonnement logiciel récurrent à CentralCorp.

## Licences et coûts par composant

| Composant | Dépôt | Licence | Coût logiciel |
|---|---|---|---|
| **CentralCorp Launcher** | [GitHub](https://github.com/CentralCorp/CentralCorp-Launcher) | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) + [permission additionnelle](https://github.com/CentralCorp/CentralCorp-Launcher/blob/master/ADDITIONAL-PERMISSIONS.md) | Gratuit |
| **CentralCorp Panel v2** | [GitHub](https://github.com/CentralCorp/centralpanel-v2) | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) + [permission additionnelle](https://github.com/CentralCorp/centralpanel-v2/blob/main/ADDITIONAL-PERMISSIONS.md) | Gratuit |
| **centralcorp-auth-guard** | [GitHub](https://github.com/CentralCorp/centralcorp-auth-guard) | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) + [permission additionnelle](https://github.com/CentralCorp/centralcorp-auth-guard/blob/main/ADDITIONAL-PERMISSIONS.md) | Gratuit |
| **minecraft-rust-core** | [GitHub](https://github.com/CentralCorp/minecraft-rust-core) | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) + [permission additionnelle](https://github.com/CentralCorp/minecraft-rust-core/blob/main/ADDITIONAL-PERMISSIONS.md) | Gratuit |
| **Documentation** | [GitHub](https://github.com/CentralCorp/centralcorp.github.io) | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) + [permission additionnelle](https://github.com/CentralCorp/centralcorp.github.io/blob/main/ADDITIONAL-PERMISSIONS.md) | Gratuit |
| **CentralCorp Installer** | [GitHub](https://github.com/CentralCorp/Installer) | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) + [permission additionnelle](https://github.com/CentralCorp/Installer/blob/master/ADDITIONAL-PERMISSIONS.md) *(base Azuriom sous MIT, voir `THIRD_PARTY_NOTICES.md`)* | Gratuit |
| **Plugin Azuriom CentralCorp** *(privé)* | [Azuriom Market](https://market.azuriom.com/resources/163) | Propriétaire *(dépôt privé)* | **3,99€** |

::: tip Permission additionnelle « Serveur de jeu » (`ADDITIONAL-PERMISSIONS.md`)
Le texte officiel de la licence **PolyForm Noncommercial 1.0.0** reste intact. Sur l’ensemble des dépôts publics CentralCorp ci-dessus (hors plugin Azuriom payant), **CentralCorp** accorde une permission additionnelle séparée :

- ✅ **Autorisé** : utiliser le logiciel pour exploiter un serveur Minecraft / de jeu accessible gratuitement aux joueurs, même s’il inclut une boutique, des grades payants, des cosmétiques ou des dons.
- ✅ **Autorisé** : distribuer gratuitement le launcher compilé aux joueurs de ce serveur.
- ❌ **Interdit** : vendre, revendre, louer, monétiser directement ou proposer en SaaS payant le logiciel ou tout fork/version dérivée.
:::

## Coûts externes éventuels à anticiper

- **Hébergement web** (PHP 8.2+ & base de données) pour le panel ou votre site Azuriom.
- **Cloudflare R2** : offre gratuite généreuse (**10 Go stockés**, **1 million d’opérations Classe A / mois**, **10 millions d’opérations Classe B / mois**, **egress gratuit**). Au-delà, facturation à l’usage. Voir [CDN Cloudflare R2](/fr/features/cdn-r2).
- **CurseForge API** et **Discord Developer Portal** : gratuits.
- **Microsoft Entra ID (Azure)** : inscription d’application gratuite pour l’authentification Microsoft/Hybride.

Consultez le [guide d’installation](/fr/install/prerequis) pour démarrer.
