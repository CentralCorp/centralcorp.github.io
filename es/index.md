---
layout: home
title: CentralCorp — Launcher de Minecraft Tauri v2, Panel Web y Plugin Azuriom
titleTemplate: false
description: Crea, personaliza y administra tu launcher de Minecraft multi-instancia con Tauri v2 + Rust, autenticación Azuriom/Microsoft/Híbrida, Auth-Guard, UI Studio, CurseForge y CDN Cloudflare R2.

hero:
  name: CentralCorp
  text: Tu launcher. Tu panel. Tu seguridad.
  tagline: Un ecosistema de Minecraft completo y fácil de usar, administrable desde un panel web gratuito autoalojado o directamente desde el plugin de Azuriom.
  actions:
    - theme: brand
      text: Empezar la instalación
      link: /es/install/prerequis
    - theme: alt
      text: Ver el Launcher
      link: /es/preview
    - theme: alt
      text: Panel vs Plugin
      link: /es/minecraft-launcher-panel

features:
  - title: Launcher rápido (Tauri v2 + Rust)
    details: Multi-instancia, Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge y Quilt, Java automático y actualizaciones automáticas en Windows, Linux y macOS.
    link: /es/preview
    linkText: Ver vista previa
  - title: UI Studio (sin programar)
    details: Modifica cada pantalla, botón, icono, color, fuente e idioma con el ratón como en Canva, con una vista previa fiel 1:1.
    link: /es/features/ui-studio
    linkText: Descubrir UI Studio
  - title: Auth-Guard (anti-evasión)
    details: Impide los launchers falsos y el robo de nombres de usuario gracias a tickets criptográficos únicos entre el panel, el launcher y tu servidor de Minecraft.
    link: /es/features/auth-guard
    linkText: Configurar Auth-Guard
  - title: CurseForge y CDN Cloudflare R2
    details: Instala tus mods y modpacks en pocos clics y aloja los archivos gratis hasta 10 GB en R2 para proteger tu ancho de banda.
    link: /es/features/cdn-r2
    linkText: Configurar R2 y CurseForge
---

## El ecosistema CentralCorp de un vistazo

CentralCorp reúne **6 piezas sencillas** que funcionan juntas para ofrecerte un launcher de Minecraft listo para usar:

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/es/preview">
    <img src="/img/v2/es/launcher-home.webp" alt="Pantalla de inicio de CentralCorp Launcher">
    <span><strong>CentralCorp Launcher</strong><small>Aplicación ligera para Windows, Linux y macOS (x64 y ARM64), 100 % personalizable.</small></span>
  </a>
  <a class="ecosystem-card" href="/es/minecraft-launcher-panel">
    <img src="/img/v2/es/panel-dashboard.webp" alt="Panel de control CentralCorp Panel v2">
    <span><strong>Panel v2 y Plugin Azuriom</strong><small>Gestor de archivos integrado, instancias, loaders, whitelist, mantenimiento, CurseForge, R2 y logs.</small></span>
  </a>
  <a class="ecosystem-card" href="/es/features/ui-studio">
    <img src="/img/v2/es/panel-ui-studio.webp" alt="UI Studio CentralCorp">
    <span><strong>UI Studio 1:1</strong><small>Editor visual estilo Canva con vista previa en vivo, 5 idiomas y exportación/importación de temas.</small></span>
  </a>
  <a class="ecosystem-card" href="/es/features/auth-guard">
    <img src="/img/v2/es/panel-auth-guard.webp" alt="CentralCorp Auth-Guard">
    <span><strong>CentralCorp Auth-Guard</strong><small>Protección de servidor para Fabric, NeoForge, Forge (1.7.10 a 1.21.8), Velocity, Paper y BungeeCord.</small></span>
  </a>
</div>

## Dos formas de instalar la parte de administración

| Característica | Panel independiente (`centralpanel-v2`) | Plugin de Azuriom (`centralcorp-panel-plugin`) |
|---|---|---|
| Alojamiento separado | Sí (PHP 8.2+) | No (directamente en tu sitio Azuriom 1.1+) |
| ¿Plugin **API-Extender** requerido? | **Sí** *(solo en modo Azuriom / Híbrido)* | **No** (integrado de forma nativa) |
| ¿Plugin **FileManager** externo requerido? | **No** (¡integrado!) | **No** (¡integrado!) |
| **Skin API** (+ **Skin3D Viewer** opcional) | Recomendado *(si Azuriom / Híbrido)* | Recomendado *(si Azuriom / Híbrido)* |
| Multi-instancia, Loaders, Mods, CurseForge, R2 | ✅ Idéntico | ✅ Idéntico |
| UI Studio 1:1, Whitelist y Mantenimiento (con jugadores Microsoft) | ✅ Idéntico | ✅ Idéntico |
| **Auth-Guard** (modo `Strict` por defecto) | ✅ Idéntico | ✅ Idéntico |
| RBAC, 2FA TOTP, Logs de auditoría y Noticias | ✅ Incluido en el panel | Gestionado de forma nativa por Azuriom |

[Ver la comparación detallada y los plugins de Azuriom recomendados](/es/minecraft-launcher-panel).

## Ruta recomendada para empezar (paso a paso)

1. [Requisitos y dependencias de Azuriom](/es/install/prerequis) — Lo que necesitas antes de empezar.
2. [Paso 1: Crear tu cuenta de GitHub y tu copia (fork)](/es/install/step1).
3. [Paso 2: Personalizar el nombre y el logo del Launcher](/es/install/step2).
4. [Paso 3: Instalar el Panel o el Plugin de Azuriom](/es/install/step3).
5. [Paso 4: Configurar tu servidor, tus mods, la whitelist y el mantenimiento](/es/install/step4).
6. [Paso 5: Lanzar la compilación automática](/es/install/step5).

## Guías detalladas por funcionalidad

- [UI Studio (personalizar la interfaz sin programar)](/es/features/ui-studio)
- [CurseForge (mods y modpacks en 1 clic)](/es/features/curseforge)
- [CDN Cloudflare R2 (descargas rápidas y gratuitas)](/es/features/cdn-r2)
- [Autenticación, Roles, 2FA, Mantenimiento y Logs anonimizados](/es/features/auth-and-security)
- [Auth-Guard (impedir launchers falsos y robo de nombres)](/es/features/auth-guard)
- [Discord Rich Presence (estado de Discord de los jugadores)](/es/features/discord-rpc)

## Recursos oficiales

- **Launcher**: [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher)
- **Panel independiente**: [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2)
- **Plugin de Azuriom** *(privado, 3,99€)*: [Azuriom Market](https://market.azuriom.com/resources/163)
- **Auth-Guard (mods y plugins de servidor)**: [CentralCorp/centralcorp-auth-guard](https://github.com/CentralCorp/centralcorp-auth-guard)
- **Installer automático**: [Releases Installer](https://github.com/CentralCorp/Installer/releases/latest)
- **Núcleo Rust**: [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core)
- **Soporte en Discord**: [Unirse al Discord de CentralCorp](https://discord.gg/VCmNXHvf77)
