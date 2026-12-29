---
layout: home
title: CentralCorp — Launcher Minecraft Tauri v2, Panel Web & Plugin Azuriom
titleTemplate: false
description: Créez, personnalisez et administrez votre launcher Minecraft multi-instances avec Tauri v2 + Rust, authentification Azuriom/Microsoft/Hybride, Auth-Guard, UI Studio, CurseForge et CDN Cloudflare R2.

hero:
  name: CentralCorp
  text: Votre launcher. Votre panel. Votre sécurité.
  tagline: Un écosystème Minecraft complet et simple à prendre en main, administrable depuis un panel web gratuit auto-hébergé ou directement depuis le plugin Azuriom.
  actions:
    - theme: brand
      text: Démarrer l’installation
      link: /fr/install/prerequis
    - theme: alt
      text: Voir le Launcher
      link: /fr/preview
    - theme: alt
      text: Panel vs Plugin
      link: /fr/minecraft-launcher-panel

features:
  - title: Launcher rapide (Tauri v2 + Rust)
    details: Multi-instances, Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge & Quilt, Java automatique et mises à jour auto sur Windows, Linux et macOS.
    link: /fr/preview
    linkText: Voir l’aperçu
  - title: UI Studio (sans coder)
    details: Modifiez chaque écran, bouton, icône, couleur, police et langue à la souris comme sur Canva, avec un aperçu fidèle 1:1.
    link: /fr/features/ui-studio
    linkText: Découvrir UI Studio
  - title: Auth-Guard (anti-contournement)
    details: Empêchez les faux launchers et les vols de pseudo grâce à des tickets cryptographiques uniques entre le panel, le launcher et votre serveur Minecraft.
    link: /fr/features/auth-guard
    linkText: Configurer Auth-Guard
  - title: CurseForge & CDN Cloudflare R2
    details: Installez vos mods et modpacks en quelques clics et hébergez les fichiers gratuitement jusqu'à 10 Go sur R2 pour protéger votre bande passante.
    link: /fr/features/cdn-r2
    linkText: Configurer R2 & CurseForge
---

## L’écosystème CentralCorp en un coup d’œil

CentralCorp rassemble **6 briques simples** qui fonctionnent ensemble pour vous offrir un launcher Minecraft clé en main :

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/fr/preview">
    <img src="/img/v2/fr/launcher-home.webp" alt="Écran d'accueil du CentralCorp Launcher">
    <span><strong>CentralCorp Launcher</strong><small>Application légère pour Windows, Linux et macOS (x64 &amp; ARM64), 100 % personnalisable.</small></span>
  </a>
  <a class="ecosystem-card" href="/fr/minecraft-launcher-panel">
    <img src="/img/v2/fr/panel-dashboard.webp" alt="Tableau de bord CentralCorp Panel v2">
    <span><strong>Panel v2 &amp; Plugin Azuriom</strong><small>Gestionnaire de fichiers intégré, instances, loaders, whitelist, maintenance, CurseForge, R2 et logs.</small></span>
  </a>
  <a class="ecosystem-card" href="/fr/features/ui-studio">
    <img src="/img/v2/fr/panel-ui-studio.webp" alt="UI Studio CentralCorp">
    <span><strong>UI Studio 1:1</strong><small>Éditeur visuel type Canva avec aperçu en direct, 5 langues et export/import de thèmes.</small></span>
  </a>
  <a class="ecosystem-card" href="/fr/features/auth-guard">
    <img src="/img/v2/fr/panel-auth-guard.webp" alt="CentralCorp Auth-Guard">
    <span><strong>CentralCorp Auth-Guard</strong><small>Protection serveur pour Fabric, NeoForge, Forge (1.7.10 à 1.21.8), Velocity, Paper et BungeeCord.</small></span>
  </a>
</div>

## Deux façons d’installer la partie admin

| Fonctionnalité | Panel autonome (`centralpanel-v2`) | Plugin Azuriom (`centralcorp-panel-plugin`) |
|---|---|---|
| Hébergement séparé | Oui (PHP 8.2+) | Non (directement dans votre site Azuriom 1.1+) |
| Plugin **API-Extender** requis ? | **Oui** *(uniquement si mode Azuriom / Hybride)* | **Non** (intégré nativement) |
| Plugin **FileManager** externe requis ? | **Non** (intégré !) | **Non** (intégré !) |
| **Skin API** (+ **Skin3D Viewer** optionnel) | Recommandé *(si Azuriom / Hybride)* | Recommandé *(si Azuriom / Hybride)* |
| Multi-instances, Loaders, Mods, CurseForge, R2 | ✅ Identique | ✅ Identique |
| UI Studio 1:1, Whitelist & Maintenance (avec joueurs Microsoft) | ✅ Identique | ✅ Identique |
| **Auth-Guard** (mode `Strict` par défaut) | ✅ Identique | ✅ Identique |
| RBAC, A2F TOTP, Logs d’audit & Actualités | ✅ Inclus dans le panel | Géré nativement par Azuriom |

[Voir la comparaison détaillée et les plugins Azuriom recommandés](/fr/minecraft-launcher-panel).

## Parcours recommandé pour débuter (pas à pas)

1. [Prérequis et dépendances Azuriom](/fr/install/prerequis) — Ce qu'il vous faut avant de commencer.
2. [Étape 1 : Créer votre compte GitHub et votre copie (fork)](/fr/install/step1).
3. [Étape 2 : Personnaliser le nom et le logo du Launcher](/fr/install/step2).
4. [Étape 3 : Installer le Panel ou le Plugin Azuriom](/fr/install/step3).
5. [Étape 4 : Configurer votre serveur, vos mods, la whitelist et la maintenance](/fr/install/step4).
6. [Étape 5 : Lancer la compilation automatique](/fr/install/step5).

## Guides détaillés par fonctionnalité

- [UI Studio (personnaliser l’interface sans coder)](/fr/features/ui-studio)
- [CurseForge (mods et modpacks en 1 clic)](/fr/features/curseforge)
- [CDN Cloudflare R2 (téléchargements rapides et gratuits)](/fr/features/cdn-r2)
- [Auth, Rôles, A2F, Maintenance & Logs anonymisés](/fr/features/auth-and-security)
- [Auth-Guard (empêcher les faux launchers et vols de pseudo)](/fr/features/auth-guard)
- [Discord Rich Presence (statut Discord des joueurs)](/fr/features/discord-rpc)

## Ressources officielles

- **Launcher** : [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher)
- **Panel autonome** : [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2)
- **Plugin Azuriom** *(privé, 3,99€)* : [Azuriom Market](https://market.azuriom.com/resources/163)
- **Auth-Guard (mods & plugins serveur)** : [CentralCorp/centralcorp-auth-guard](https://github.com/CentralCorp/centralcorp-auth-guard)
- **Installer automatique** : [Releases Installer](https://github.com/CentralCorp/Installer/releases/latest)
- **Cœur Rust** : [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core)
- **Support Discord** : [Rejoindre le Discord CentralCorp](https://discord.gg/VCmNXHvf77)
