---
title: "CurseForge: instalar mods y modpacks en pocos clics"
description: Guía para principiantes para conseguir una clave API gratuita de CurseForge, instalar mods o grandes modpacks y actualizarlo todo en 1 clic.
---

# Gestor de CurseForge (Mods y Modpacks)

El gestor de **CurseForge** integrado (*Launcher y Contenido → CurseForge*) funciona exactamente igual en **Panel v2** y en el **Plugin de Azuriom**.

![Gestor CurseForge CentralCorp](/img/v2/es/panel-curseforge.webp)

## 1. Conseguir tu clave API gratuita (2 minutos)

1. Ve a la **[CurseForge Developer Console](https://console.curseforge.com/)**.
2. Crea una cuenta de desarrollador gratuita.
3. Haz clic en **API Keys** y genera una nueva clave (siempre empieza por **`$2a$10$`**).
4. Copia la clave **completa** (sin espacios antes ni después) y pégala en **CurseForge → Clave API**.

::: warning ¿Error HTTP 403?
Comprueba que la clave empieza por `$2a$10$` y que no hay ningún espacio oculto al final.
:::

## 2. Instalar un mod (y elegir su versión)

1. Selecciona tu instancia activa en la parte superior de la página.
2. Busca un mod (ej. *JEI*, *JourneyMap*, *Sodium*).
3. Solo se muestran las versiones **compatibles** con tu Minecraft y tu loader.
4. Haz clic en **Instalar** para descargar la última versión, ¡o abre la lista de versiones para elegir una en concreto!

## 3. Instalar un modpack completo (incluso de 400+ mods)

Los modpacks grandes se instalan **en pequeños lotes** para no saturar ni hacer fallar tu alojamiento web. Al final, un resumen claro te indica:
- **Instalados**: los mods descargados y listos para jugar.
- **Omitidos (no-.jar)**: archivos que no son mods o recursos secundarios del pack.
- **Fallidos**: mods con descarga externa bloqueada por su autor (puedes añadirlos a mano desde el gestor de archivos).

## 4. Actualizaciones en 1 clic y mods externos

- Los archivos `.jar` subidos a mano se separan de los mods de CurseForge.
- Haz clic en **Conciliar** (huella Murmur2) para reconocer automáticamente tus mods antiguos y activar la **actualización en 1 clic**.
