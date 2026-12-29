---
title: "Auth-Guard: protege tu servidor (anti-suplantación y launcher oficial)"
description: Guía sencilla y completa para instalar y configurar CentralCorp Auth-Guard en tu panel/plugin, tu servidor de Minecraft (Forge, Fabric, NeoForge, Velocity, Paper, BungeeCord) y tu launcher.
---

# CentralCorp Auth-Guard: guía completa para principiantes

**[CentralCorp Auth-Guard](https://github.com/CentralCorp/centralcorp-auth-guard)** es un sistema de seguridad que comprueba automáticamente **dos cosas** en cuanto un jugador intenta entrar a tu servidor de Minecraft:

1. **Que usa TU launcher oficial** (no otro launcher ni una versión modificada).
2. **Que realmente es el dueño de su nombre de usuario** (¡imposible robar el nombre de un administrador o de otro jugador, incluso en modo offline / `online-mode=false` o en modo Híbrido!).

::: tip Explicado en palabras sencillas
Imagina una **entrada de cine de un solo uso**: en cada conexión, tu launcher pide en secreto una entrada firmada a tu panel/plugin. Tu servidor de Minecraft comprueba esa entrada antes de dejar entrar al jugador. ¡Si no tiene una entrada válida (o si ya se usó), la puerta permanece cerrada con un mensaje claro!
:::

![Configuración de Auth-Guard en el panel](/img/v2/es/panel-auth-guard.webp)

---

## Paso 1: Activar Auth-Guard en el Panel o en el Plugin

1. Abre **Servidor y Config → Auth-Guard** *(panel)* o **Configuración → Auth-Guard** *(plugin de Azuriom)*.
2. Activa el interruptor **Activar Auth-Guard**.
3. Elige el **Modo por defecto**:
   - **`Strict`** *(recomendado, valor por defecto)*: bloquea a cualquier jugador que no entre desde el launcher oficial con un ticket válido.
   - **`Permissive`**: deja entrar a los jugadores sin ticket pero verifica a quienes sí lo traen (útil durante una transición o fase de pruebas).
   - **`Off`**: desactiva la protección.
4. *(Recomendado en modo Híbrido)* Deja marcada la opción **Bloquear cuentas de Azuriom que usen un nombre oficial de Microsoft/Mojang**: ¡impide que un jugador de Azuriom elija un nombre que ya pertenece a una cuenta real de Microsoft!
5. *(Opcional)* Indica una **Versión mínima del launcher** (ej. `5.0.0`) para obligar a los jugadores a actualizar su launcher antes de jugar.
6. Haz clic en **Guardar**.

### Crear la clave de firma y el token de servidor

1. En la pestaña **Claves de firma**, comprueba que haya una clave **Activa** (si no, haz clic en **Generar / Rotar**).
2. En la pestaña **Tokens de servidor (Server Tokens)**:
   - Ponle un nombre claro (ej. `Servidor Survival`).
   - Deja las instancias vacías para permitir todas, o selecciona únicamente la instancia correspondiente.
   - Haz clic en **Crear** y **copia el token de inmediato** (¡no volverá a mostrarse completo!):
     - En **Panel v2**, empieza por **`cc_ag_...`**
     - En el **Plugin de Azuriom**, empieza por **`ccag_srv_...`**

::: tip Modo por instancia
Puedes elegir un modo distinto para una instancia concreta (ej. `Strict` en Survival, `Permissive` en un servidor de pruebas) directamente en **Instancias → Editar instancia → Modo Auth-Guard**.
:::

---

## Paso 2: Descargar el archivo `.jar` correcto

Ve a la página **[Releases de CentralCorp Auth-Guard](https://github.com/CentralCorp/centralcorp-auth-guard/releases)** y descarga **únicamente el archivo correspondiente a tu servidor**:

| Tipo de servidor | Versiones compatibles | Archivo a descargar | ¿Dónde colocarlo? |
|---|---|---|---|
| **Fabric** | `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-fabric-<version>-1.0.0.jar` | Carpeta `mods/` del servidor **Y** del launcher |
| **NeoForge** | `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.5`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-neoforge-<version>-1.0.0.jar` | Carpeta `mods/` del servidor **Y** del launcher |
| **Forge** | `1.7.10`, `1.12.2`, `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.21.1`, `1.21.4`, `1.21.8` | `centralcorp-auth-guard-forge-<version>-1.0.0.jar` | Carpeta `mods/` del servidor **Y** del launcher |
| **Velocity** *(recomendado para Paper)* | `3.3+ / 3.4` | `centralcorp-auth-guard-velocity-1.0.0.jar` | Carpeta `plugins/` del proxy Velocity |
| **Paper** | `1.21+` | `centralcorp-auth-guard-paper-1.0.0.jar` | Carpeta `plugins/` del servidor Paper |
| **BungeeCord** | `1.21` | `centralcorp-auth-guard-bungeecord-1.0.0.jar` | Carpeta `plugins/` del proxy BungeeCord |

::: warning Importante para servidores con mods (Forge / Fabric / NeoForge)
No olvides poner el **mismo archivo `.jar`** en ambos sitios:
- en la carpeta `mods/` de tu **servidor de Minecraft**, **Y**
- en la carpeta `mods/` de tu instancia en el **Gestor de archivos del Panel/Plugin** (para que los jugadores lo descarguen automáticamente).
:::

::: tip ¿Usas Paper?
En un servidor Paper solo, la verificación se realiza justo después de conectarse (el jugador queda inmóvil hasta ser validado). Para bloquear **antes** de entrar al mundo (máxima seguridad), coloca un proxy **Velocity** delante de Paper con el plugin `centralcorp-auth-guard-velocity-1.0.0.jar`.
:::

---

## Paso 3: Configurar el archivo `centralcorp-auth-guard.properties`

Inicia el servidor una primera vez para generar el archivo de configuración y luego ábrelo:
- **Forge / Fabric / NeoForge**: `config/centralcorp-auth-guard.properties`
- **Velocity / Paper / BungeeCord**: `plugins/CentralCorpAuthGuard/centralcorp-auth-guard.properties` (o `plugins/centralcorp-auth-guard/`)

Simplemente reemplaza los valores de abajo por los tuyos:

```properties
mode=STRICT
instance=survival
verify_url=https://panel.tusitio.com/utils/auth-guard/verify
jwks_url=https://panel.tusitio.com/utils/auth-guard/jwks
server_token=PEGA_TU_TOKEN_AQUI
min_launcher_version=5.0.0
allow_offline_fallback=true
clock_skew_seconds=5
connect_timeout_ms=3000
read_timeout_ms=5000
auth_timeout_seconds=8
fail_closed_on_error=true
```

### Explicación sencilla de cada línea

| Línea | Qué significa en español sencillo |
|---|---|
| `mode` | `STRICT` (bloquea intrusos) o `PERMISSIVE` (prueba sin bloquear). |
| `instance` | El **slug** exacto de tu instancia (ej. `survival`, visible en *Instancias*). |
| `verify_url` | Dirección de verificación que aparece en **Auth-Guard → Endpoints** (¡comprueba la doble barra **`https://`**!). |
| `jwks_url` | Dirección de las claves públicas que aparece en el mismo sitio en **Auth-Guard**. |
| `server_token` | El token secreto copiado en el paso 1 (`cc_ag_...` o `ccag_srv_...`). |
| `min_launcher_version` | Versión mínima del launcher permitida (déjalo vacío para no filtrar). |
| `allow_offline_fallback` | `true` = si tu web tiene una breve caída, el servidor puede verificar los tickets con la clave ya guardada en memoria. |
| `auth_timeout_seconds` | Segundos que espera antes de desconectar a un jugador que no respondió (8s recomendado). |
| `fail_closed_on_error` | `true` = en caso de duda o error crítico, se rechaza la entrada (más seguro). |

Después reinicia tu servidor de Minecraft: ¡verás en la consola un mensaje indicando que **CentralCorp Auth-Guard** se ha cargado!

---

## Paso 4: Personalizar los mensajes de error que ven los jugadores en Minecraft

En lugar de un simple `"Disconnected"`, puedes mostrar un mensaje claro en español a tus jugadores directamente en `centralcorp-auth-guard.properties`:

```properties
use_server_kick_messages=true
kick_message_missing=Por favor, inicia el juego desde el launcher oficial. [{code}]
kick_message_timeout=No se recibió respuesta de autenticación. Mantén el launcher abierto y comprueba que el mod esté instalado. [{code}]
kick_message_invalid=Autenticación rechazada ({code}). Vuelve a abrir el juego desde el launcher oficial.
kick_message_expired=Tu ticket de conexión ha caducado ({code}). Vuelve a abrir el juego desde el launcher oficial.
kick_message_replayed=Este ticket ya se ha utilizado ({code}). Mantén el launcher abierto para poder reconectarte.
kick_message_outdated=Tu launcher no está actualizado ({code}). Actualízalo a la versión {min_version} o superior.
kick_message_manifest=Se ha detectado una versión no oficial del launcher ({code}). Descarga la versión oficial.
kick_message_panel_unreachable=El servicio de autenticación no está disponible temporalmente ({code}). Inténtalo de nuevo en un momento.
kick_message_username_reserved=Este nombre de usuario pertenece a una cuenta oficial de Microsoft ({code}). Inicia sesión con Microsoft o cambia de nombre.
kick_message_banned=Tu cuenta está baneada de este servidor ({code}).
kick_message_maintenance=El servidor está actualmente en mantenimiento ({code}).
kick_message_not_whitelisted=Tu cuenta no está en la whitelist de este servidor ({code}).
```

**Variables que puedes usar automáticamente:**
- `{code}`: código técnico corto (útil para soporte)
- `{username}`: nombre de usuario del jugador
- `{instance}`: identificador de la instancia
- `{min_version}`: versión mínima requerida

---

## Consejo: permitir que los jugadores salgan y vuelvan a entrar sin reiniciar Minecraft

En los **Ajustes del launcher** de los jugadores, el servidor local de renovación automática sigue activo mientras el launcher esté abierto (o en modo *Cerrar todo*). En cuanto un jugador se desconecta y vuelve a pulsar *Unirse*, el mod pide automáticamente un **nuevo ticket fresco** al launcher.

---

## Solución rápida de problemas (errores frecuentes)

| Mensaje en la consola | Causa más frecuente | Solución |
|---|---|---|
| `panel_unreachable` / `Failed to select a proxy` | Error de escritura en `verify_url` (ej. `https:/` en lugar de `https://`) o sitio inaccesible | Comprueba que tenga bien **`https://`** y prueba la URL desde tu hosting. |
| `missing_ticket` / `missing_ticket_timeout` | El jugador no usa el launcher oficial, o el mod cliente no está en `mods/` | Comprueba que el `.jar` esté en `mods/` del launcher y vuelve a iniciar el juego desde él. |
| `ticket_replayed` | El jugador salió y volvió a entrar cuando su launcher se había cerrado justo tras iniciar el juego | Mantén el launcher abierto en segundo plano para obtener un nuevo ticket automáticamente. |
| `username_reserved_microsoft` | En modo Híbrido, la cuenta de Azuriom usa un nombre que ya pertenece a una cuenta real de Microsoft | El jugador debe iniciar sesión con su cuenta de Microsoft o elegir otro nombre. |
| `uuid_mismatch` | Problema de modo `online-mode` / UUID entre el panel y el servidor | Comprueba que tengas la última versión del panel/plugin y que la cuenta de Microsoft esté bien configurada. |
| `token refusé` | `server_token` copiado incorrectamente | Genera un nuevo token en **Auth-Guard → Tokens de servidor** (`cc_ag_...` en el panel, `ccag_srv_...` en el plugin). |
