---
layout: home
title: CentralCorp — Launcher Minecraft Tauri v2, Panel Web & Plugin Azuriom
titleTemplate: false
description: Créez, personnalisez et administrez votre launcher Minecraft multi-instances avec Tauri v2 + Rust, authentification Azuriom/Microsoft/Hybride, UI Studio, CurseForge et CDN Cloudflare R2.

hero:
  name: CentralCorp
  text: Votre launcher. Votre panel. Votre infrastructure.
  tagline: Un écosystème Minecraft complet en Tauri v2 + Rust, administrable depuis un panel web auto-hébergé ou directement depuis le plugin Azuriom.
  actions:
    - theme: brand
      text: Installer CentralCorp
      link: /fr/install/prerequis
    - theme: alt
      text: Voir le Launcher
      link: /fr/preview
    - theme: alt
      text: Panel vs Plugin
      link: /fr/minecraft-launcher-panel

features:
  - title: Launcher Tauri v2 + Rust
    details: Ultra-léger et rapide, multi-instances, Vanilla, Forge, Fabric, LegacyFabric, NeoForge & Quilt, Java embarqué et auto-update multi-OS.
    link: /fr/preview
    linkText: Voir l’aperçu
  - title: Authentification Azuriom, Microsoft & Hybride
    details: Choisissez Azuriom, Microsoft (Entra ID) ou le mode Hybride. Whitelist, maintenance globale et par instance incluses.
    link: /fr/features/auth-and-security
    linkText: Auth & Sécurité
  - title: UI Studio (type Canva)
    details: Personnalisez chaque écran, bouton, icône Lucide, police, couleur, langue et page statique avec aperçu 1:1 en direct et export/import de presets.
    link: /fr/features/ui-studio
    linkText: Découvrir UI Studio
  - title: CurseForge & CDN Cloudflare R2
    details: Installez mods et modpacks avec choix de version, réconciliation Murmur2, mises à jour en 1 clic et synchronisation différentielle sur R2.
    link: /fr/features/cdn-r2
    linkText: Configurer R2 & CurseForge
---

## L’écosystème CentralCorp

CentralCorp réunit **cinq briques complémentaires** pour déployer, personnaliser et maintenir un launcher Minecraft professionnel tout en gardant la maîtrise complète de vos données et de votre bande passante.

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/fr/preview">
    <img src="/img/v2/launcher-home.png" alt="Interface du CentralCorp Launcher">
    <span><strong>CentralCorp Launcher</strong><small>Application desktop Tauri v2 + Rust (Windows, Linux, macOS) propulsée par <code>minecraft-rust-core</code>.</small></span>
  </a>
  <a class="ecosystem-card" href="/fr/minecraft-launcher-panel">
    <img src="/img/v2/panel-dashboard.png" alt="CentralCorp Panel v2">
    <span><strong>CentralCorp Panel v2</strong><small>Panel Laravel 11 auto-hébergé avec RBAC, A2F TOTP, logs d’audit, actualités et API joueurs Microsoft.</small></span>
  </a>
  <a class="ecosystem-card" href="/fr/features/ui-studio">
    <img src="/img/v2/panel-ui-studio.png" alt="UI Studio CentralCorp">
    <span><strong>UI Studio 1:1</strong><small>Éditeur visuel sans code avec aperçu fidèle au pixel près, multilingue (FR/EN/ES/DE/RU) et presets JSON.</small></span>
  </a>
  <a class="ecosystem-card" href="/fr/install/step3">
    <img src="/img/installer.png" alt="CentralCorp Installer">
    <span><strong>Installer &amp; Plugin Azuriom</strong><small>Déployez le panel autonome via l’Installer ou intégrez tout directement dans Azuriom 1.1+.</small></span>
  </a>
</div>

## Deux modes de déploiement au choix

| Fonctionnalité | Panel autonome (`centralpanel-v2`) | Plugin Azuriom (`centralcorp-panel-plugin`) |
|---|---|---|
| Hébergement | Hébergement PHP 8.2+ dédié ou sous-domaine | Directement dans votre site Azuriom 1.1+ |
| Authentification joueur | Azuriom (via `API-extender`), Microsoft, ou Hybride | Azuriom natif (sans plugin API externe), Microsoft, ou Hybride |
| Multi-instances, Loaders, Mods optionnels | ✅ Inclus | ✅ Inclus |
| Gestionnaire CurseForge (mods &amp; modpacks) | ✅ Inclus | ✅ Inclus |
| CDN Cloudflare R2 (sync différentielle) | ✅ Inclus | ✅ Inclus |
| UI Studio 1:1 &amp; Multilingue (5 langues) | ✅ Inclus | ✅ Inclus |
| Explorateur de fichiers `Ignore` | ✅ Inclus | ✅ Inclus |
| Logs crash anonymisés (`CC-XXXX-XXXX`) | ✅ Inclus | ✅ Inclus |
| RBAC, A2F (TOTP) &amp; Audit Logs | ✅ Exclusif Panel | Géré nativement par Azuriom |
| Actualités intégrées &amp; API Bearer joueurs | ✅ Exclusif Panel | Géré nativement par Azuriom |

[Comparer en détail le Panel et le Plugin Azuriom](/fr/minecraft-launcher-panel).

## Guides rapides

1. [Prérequis techniques](/fr/install/prerequis) — Git, Node.js, Rust (optionnel), PHP 8.2+.
2. [Installer et configurer le Launcher](/fr/install/step1) — Fork, `package.json`, `tauri.conf.json`, compilation GitHub Actions.
3. [Déployer le Panel ou le Plugin Azuriom](/fr/install/step3) — Installer automatique ou installation du plugin.
4. [Configurer l’UI Studio](/fr/features/ui-studio) — Personnalisation complète sans code.
5. [Configurer CurseForge](/fr/features/curseforge) — Clé API, mods, modpacks et mises à jour.
6. [Configurer Cloudflare R2](/fr/features/cdn-r2) — Soulagez la bande passante de votre hébergeur.
7. [Auth, RBAC, A2F, Maintenance &amp; Logs](/fr/features/auth-and-security) — Sécurisez votre panel et vos serveurs.
8. [Discord Rich Presence](/fr/features/discord-rpc) — Statut Discord dynamique par instance.

## Ressources officielles

- **Launcher** : [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher) (licence [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0))
- **Panel autonome** : [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2) (licence [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0))
- **Plugin Azuriom** *(privé)* : disponible uniquement sur [Azuriom Market](https://market.azuriom.com/resources/163) (**3,99€**)
- **Installer** : [Releases Installer](https://github.com/CentralCorp/Installer/releases/latest) (licence [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0), base Azuriom sous MIT)
- **Cœur Rust** : [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core) (licence [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0))
- **Support Discord** : [Rejoindre le Discord CentralCorp](https://discord.gg/VCmNXHvf77)

Pour en savoir plus sur les coûts et licences, consultez la page [launcher Minecraft gratuit avec panel web](/fr/launcher-minecraft-gratuit).
