---
title: "Panel autónomo vs Plugin Azuriom"
description: Compara CentralCorp Panel v2 y el plugin nativo de Azuriom v2.1 para elegir la mejor arquitectura.
---

# Panel autónomo y Plugin Azuriom

Ambos comparten la misma API del launcher y los 5 idiomas (`FR`, `EN`, `ES`, `DE`, `RU`).

| Función | Panel v2 (`centralpanel-v2`) | Plugin Azuriom (`v2.1.x`) |
|---|---|---|
| Alojamiento PHP 8.2+ separado | Sí | No (dentro de Azuriom 1.1+) |
| Plugin `API-extender` requerido | Solo si se vincula a Azuriom | **No** (API nativa Azuriom) |
| Modo solo Microsoft | ✅ Jugadores, roles y API Bearer integrados | ✅ Compatible Híbrido / Microsoft |
| Multi-instancias, Loaders (`Vanilla`/Forge/Fabric/NeoForge/Quilt) | ✅ | ✅ |
| Explorador `Ignore`, Mods opcionales, Whitelist, Mantenimiento | ✅ | ✅ |
| CurseForge, CDN Cloudflare R2, UI Studio 1:1, Discord RPC | ✅ | ✅ |
| Logs de fallos anonimizados (`CC-XXXX-XXXX`) | ✅ | ✅ |
| RBAC, 2FA (TOTP) y Logs de auditoría | ✅ Exclusivo del Panel | Gestionado por Azuriom |
| Módulo de Noticias integrado | ✅ Exclusivo del Panel | Noticias nativas de Azuriom |

![Panel CentralCorp v2](/img/v2/panel-dashboard.png)
