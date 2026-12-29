---
title: "Panel independiente vs Plugin Azuriom: ¿cuál elegir?"
description: Compara en detalle CentralCorp Panel v2 y el plugin de Azuriom (gestor de archivos integrado, dependencias de Azuriom, Whitelist, Mantenimiento, Auth-Guard y paridad 1:1).
---

# Panel independiente vs Plugin Azuriom

**CentralCorp** te ofrece exactamente las mismas herramientas de gestión de launcher en dos formatos a tu elección:

- **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)** — un sitio de administración **gratuito e independiente** para instalar en tu alojamiento web (mediante el [Installer automático](/es/install/step3)).
- **CentralCorp Panel Plugin** — un plugin **privado y de pago (3,99€)** que se integra directamente en tu sitio **Azuriom 1.1+**, disponible únicamente en el [Azuriom Market](https://market.azuriom.com/resources/163).

Ambos ofrecen hoy **el mismo diseño, los mismos textos, las mismas traducciones (FR, EN, ES, DE, RU)** y un **gestor de archivos integrado** (¡**ya no necesitas** instalar un plugin externo `filemanager`!).

![Panel de control CentralCorp Panel v2](/img/v2/es/panel-dashboard.webp)

## Tabla comparativa completa

| Característica | Panel v2 (`centralpanel-v2`) | Plugin Azuriom (`v2.1.32+`) |
|---|---|---|
| Alojamiento web separado requerido | Sí (PHP 8.2+ o subdominio) | No (instalado dentro de Azuriom) |
| **Plugin `filemanager` externo requerido** | **No (integrado)** | **No (integrado)** |
| **Plugin `API-Extender` requerido** | **Sí** *(solo en modo Azuriom / Híbrido)* | **No** (API nativa de Azuriom) |
| **Skin API / Skin3D Viewer** | Recomendado *(si Azuriom / Híbrido)* | Recomendado *(si Azuriom / Híbrido)* |
| Solo autenticación Microsoft | ✅ Cuentas, roles y API integrados | ✅ Compatible |
| Autenticación Azuriom o Híbrida | ✅ (con `API-Extender`) | ✅ (nativo sin plugin de API) |
| Multi-instancias aisladas | ✅ | ✅ |
| Loaders: Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge, Quilt | ✅ | ✅ |
| Gestor de archivos + explorador `Ignore` | ✅ Integrado | ✅ Integrado |
| **Whitelist** (global / instancia, añadido manual, **jugadores Microsoft**, roles) | ✅ | ✅ *(idéntico, con usuarios/roles nativos de Azuriom)* |
| **Mantenimiento global y por instancia** (con **jugadores Microsoft** seleccionables) | ✅ | ✅ *(idéntico, con usuarios/roles nativos de Azuriom)* |
| **Auth-Guard** (modo **`Strict`** por defecto, claves Ed25519, tokens de servidor) | ✅ | ✅ |
| **CurseForge** (mods, modpacks, elección de versión, conciliación Murmur2) | ✅ | ✅ |
| **Cloudflare R2 CDN** (sincronización diferencial y purga con progreso) | ✅ | ✅ |
| **UI Studio 1:1** (sin programar, 5 idiomas, presets JSON, páginas estáticas) | ✅ | ✅ |
| **Discord Rich Presence** (global y por instancia) | ✅ | ✅ |
| **Logs de fallos de jugadores anonimizados** (`CC-XXXX-XXXX`) | ✅ | ✅ |
| **RBAC** (roles/permisos del panel) | ✅ Exclusivo del Panel | Gestionado por Azuriom |
| **2FA Google/Microsoft Auth** (código QR) | ✅ Exclusivo del Panel | Gestionado por Azuriom |
| **Logs de auditoría de admin** (IP oculta + purga automática) | ✅ Exclusivo del Panel | Gestionado por Azuriom |
| **Noticias integradas** | ✅ Exclusivo del Panel | Artículos nativos de Azuriom |

## Plugins de Azuriom que debes conocer (según tu elección)

| Plugin Azuriom | Enlace oficial | Utilidad | ¿Obligatorio? |
|---|---|---|---|
| **CentralCorp Panel Plugin** *(3,99€)* | [Azuriom Market #163](https://market.azuriom.com/resources/163) | Integra todo el panel directamente en Azuriom | Solo si eliges el **Plugin** |
| **API-Extender** | [Azuriom Market #167](https://market.azuriom.com/resources/167) | Permite al **Panel independiente** leer las cuentas, roles y nombres de usuario de Azuriom | **Sí** para el **Panel independiente** en modo **Azuriom** o **Híbrido**. *No necesario para el Plugin.* |
| **Skin API** | [Azuriom Market #18](https://market.azuriom.com/resources/18) | Permite a los jugadores cambiar y mostrar su skin/capa de Minecraft | **Recomendado** en modo **Azuriom** o **Híbrido** (panel y plugin) |
| **Skin3D Viewer** | [Azuriom Market #148](https://market.azuriom.com/resources/148) | Añade una vista previa 3D animada de los skins compatible con Skin API | **Opcional** (recomendado como complemento de Skin API) |
| ~~`filemanager`~~ | *(ya no es necesario)* | Reemplazado por el gestor de archivos **directamente integrado** | **No — ¡ya no se requiere!** |

## ¿Qué opción elegir?

- **¿Ya tienes un sitio Azuriom y quieres todo en el mismo lugar?** → Elige el **Plugin de Azuriom** (no necesitas API-Extender ni un alojamiento separado).
- **¿No usas Azuriom (solo modo Microsoft)** o prefieres separar el panel con **RBAC**, **2FA dedicada** y **logs de auditoría**? → Elige el **Panel v2 independiente**.

Pasa a los [Requisitos y dependencias detalladas](/es/install/prerequis).
