---
title: "Paso 4: Configuración paso a paso"
description: Guía sencilla con capturas de pantalla para configurar tus instancias, el Loader (Vanilla/Forge/Fabric/LegacyFabric/NeoForge/Quilt), tus archivos, Ignore, la Whitelist, el Mantenimiento y Auth-Guard.
---

# Paso 4: Configuración paso a paso

Una vez conectado a tu **Panel** (o a tu **Plugin de Azuriom**), sigue estos pasos en orden. **¡Los menús y los textos ahora son idénticos en ambos!**

## 1. Crear y editar una instancia

Ve a **Instancias**. Una instancia = un servidor o un modpack (ej. *Survival Modded*, *Vanilla+*).

![Gestión de instancias de CentralCorp](/img/v2/es/panel-instances.webp)

Haz clic en **Editar** para ajustar el nombre, el icono, la imagen de fondo, el servidor de Minecraft asociado, la conexión automática (`Auto-connect`) y el **modo Auth-Guard** propio de esa instancia:

![Editar una instancia](/img/v2/es/panel-instance-edit.webp)

::: tip Selector de instancia activa
En la parte superior de la pantalla, puedes elegir en qué instancia estás trabajando antes de ir a *Loader*, *Mods opcionales*, *Ignore*, *Whitelist* o *Mantenimiento*.
:::

## 2. Configurar la versión de Minecraft, el Loader, Java y la RAM

Abre la pestaña **Loader**:
- **Versión de Minecraft**: ej. `1.20.1`, `1.21.1`, `1.12.2`.
- **Tipo de Loader**:
  - **`Vanilla`**: sin mods (los ajustes de compilación se ocultan automáticamente).
  - **`Forge`**, **`Fabric`**, **`NeoForge`**, **`Quilt`**: elige la versión de build en la lista desplegable.
  - **`LegacyFabric`**: **solo funciona para Minecraft `1.13.2` y anteriores** (ej. `1.8.9`, `1.12.2`). Para `1.20.1` o más reciente, usa **Fabric**.
- **Versión de Java**: déjalo vacío para la detección automática, o fuerza `8`, `17` o `21`.
- **RAM mín. / máx.**: ej. `2048` / `4096` MB (o `4096` / `8192` para un modpack grande).
- **Java integrado**: permite que el launcher descargue la versión correcta de Java automáticamente para el jugador.
- **Verificación estricta de archivos**: impide que los jugadores añadan mods de trampa.

![Configuración del Loader y la RAM](/img/v2/es/panel-loader.webp)

## 3. Subir tus archivos y configurar `Ignore`

Abre el **Gestor de archivos** (¡ya integrado, sin plugin externo!) para subir tus carpetas `mods/`, `config/`, `resourcepacks/`, `shaderpacks/`.

Después, en la pestaña **Ignore**, explora los archivos de la instancia y haz clic en:
- **Seleccionar** para **excluir** un archivo de la sincronización (ej. `options.txt` o `shaderpacks` para que los jugadores conserven sus ajustes gráficos).
- **Deseleccionar** para volver a incluirlo.

![Explorador de archivos Ignore](/img/v2/es/panel-ignore.webp)

## 4. Configurar la Whitelist

Ve a **Instancias → Whitelist**:
1. Activa el interruptor **Activar la whitelist para esta instancia**.
2. Elige el **Alcance**: solo la **Instancia activa** o **Global** (todas las instancias).
3. Añade a quien quieras de 4 formas:
   - **Nombres de usuario manuales** (separados por comas o saltos de línea).
   - **Roles manuales**.
   - **Jugadores Microsoft** registrados (casillas de verificación con búsqueda).
   - **Usuarios y roles de Azuriom** (nativos en el plugin, o mediante API-Extender en el panel).

![Gestión de la Whitelist](/img/v2/es/panel-whitelist.webp)

## 5. Mantenimiento global vs Mantenimiento por instancia

- **Mantenimiento por instancia** (*Instancias → Mantenimiento*): cierra **una sola instancia** (útil para actualizar un servidor sin bloquear los demás).
- **Mantenimiento global** (*Servidor y Config → Mantenimiento global*): cierra **todo el launcher**.

En ambos casos, puedes:
- escribir un mensaje personalizado,
- marcar los **roles** con permiso para entrar (*bypass*),
- marcar directamente a los **jugadores Microsoft** Y a los **usuarios de Azuriom** (o escribir un nombre de usuario manualmente).

![Mantenimiento por instancia con selección de jugadores Microsoft](/img/v2/es/panel-maintenance.webp)

## 6. Proteger tu servidor con Auth-Guard

¡Antes de abrir al público, activa **[Auth-Guard](/es/features/auth-guard)** para garantizar que nadie pueda suplantar un nombre de usuario ni saltarse tu launcher oficial!

## 7. Guías complementarias

- [UI Studio (personalizar todo el launcher sin programar)](/es/features/ui-studio)
- [CurseForge (instalar mods y modpacks en 1 clic)](/es/features/curseforge)
- [CDN Cloudflare R2 (descargas rápidas y gratuitas)](/es/features/cdn-r2)
- [Auth, RBAC, 2FA y Logs anonimizados](/es/features/auth-and-security)
- [Discord Rich Presence](/es/features/discord-rpc)

Cuando todo esté listo, pasa al [Paso 5: Compilar y distribuir tu Launcher](/es/install/step5).
