---
title: "Autenticación, RBAC, 2FA, Mantenimiento y Logs"
description: Guía sencilla para configurar el inicio de sesión Azuriom/Microsoft/Híbrido, el mantenimiento con jugadores Microsoft, el RBAC/2FA del panel y los logs anonimizados.
---

# Auth, Seguridad, RBAC, 2FA y Logs

## 1. Elegir cómo inician sesión tus jugadores

En los ajustes generales, CentralCorp ofrece **3 modos**:
- **Azuriom**: los jugadores usan la cuenta de tu sitio Azuriom *(nativo en el plugin, o mediante [API-Extender](https://market.azuriom.com/resources/167) en el panel independiente)*.
- **Microsoft**: los jugadores usan su cuenta oficial real de Minecraft/Microsoft.
- **Híbrido (`both`)**: ambos botones aparecen juntos para que los jugadores elijan.

### Activar el inicio de sesión con Microsoft (gratis en Azure)

1. Inicia sesión en el **[Portal de Microsoft Azure](https://portal.azure.com/)** → **App registrations** → **New registration**.
2. Elige *Personal Microsoft accounts* (o *Multitenant + personal*).
3. Copia el **Application (client) ID**.
4. Pégalo en los **Ajustes generales** de tu panel o plugin.

### Proteger tu servidor contra launchers falsos y robo de nombres

¡Activa **[CentralCorp Auth-Guard](/es/features/auth-guard)** para bloquear a cualquier jugador que no use tu launcher oficial o que intente usar el nombre de Microsoft de otro jugador en modo Híbrido!

## 2. Mantenimiento global, Mantenimiento por instancia y Whitelist

- **Mantenimiento global** (*Servidor y Config → Mantenimiento global*): cierra todo el launcher con un mensaje personalizado.
- **Mantenimiento por instancia** (*Instancias → Mantenimiento*): cierra únicamente una instancia concreta.
- **Whitelist** (*Instancias → Whitelist*): permite entrar solo a ciertos jugadores o roles (alcance **Instancia** o **Global**).
- Tanto en el **panel** como en el **plugin**, puedes marcar directamente:
  - los **roles** (del panel o de Azuriom),
  - los **jugadores Microsoft registrados** (con buscador),
  - los **usuarios de Azuriom**,
  - o escribir un **nombre de usuario / rol manualmente**.

![Mantenimiento global con selección de jugadores Microsoft](/img/v2/es/panel-security.webp)

![Gestión de jugadores Microsoft](/img/v2/es/panel-players.webp)

## 3. Seguridad avanzada del Panel *(solo Panel independiente)*

*(En el plugin de Azuriom, las cuentas del staff, roles, 2FA y registros ya los gestiona Azuriom.)*

### Roles y permisos (RBAC)
Crea cuentas para tus moderadores o desarrolladores y marca **exactamente** qué pueden ver o modificar (Instancias, CurseForge, CDN, UI Studio, Logs de jugadores, etc.). El último administrador no se puede eliminar por error.

![Roles y permisos RBAC](/img/v2/es/panel-rbac.webp)

### Autenticación en dos pasos (2FA / TOTP)
Cada miembro del equipo puede activar **Google Authenticator** o **Microsoft Authenticator** escaneando un código QR en su perfil (con códigos de recuperación). Un administrador también puede **hacer obligatorio el 2FA** para determinadas cuentas.

### Logs de auditoría de admin
Cada acción importante queda registrada (quién, cuándo, qué) con la dirección IP **oculta por defecto** (botón para mostrarla) y una **purga automática** tras X días.

![Logs de auditoría del panel](/img/v2/es/panel-audit-logs.webp)

## 4. Logs de fallos de jugadores anonimizados (`CC-XXXX-XXXX`)

Disponible en **Panel v2** y en el **Plugin de Azuriom**:
- En **Ajustes → Logs** del launcher, el jugador ve sus logs con **todos los datos privados sustituidos por `***`** (tokens, UUID, nombres de usuario, correos, IP, rutas de Windows/Linux/macOS).
- Al hacer clic en **Enviar logs**, aparece un código único (ej. `CC-8F3K-92M1`).
- ¡El jugador solo tiene que darte ese código en un ticket de Discord y encontrarás su informe en **Logs de jugadores**!

![Logs de jugadores anonimizados](/img/v2/es/panel-player-logs.webp)
