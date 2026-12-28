---
title: "Auth, RBAC, 2FA, Auditoría y Logs"
description: Configura Azuriom, Microsoft Entra ID, modo Híbrido, mantenimiento, RBAC/2FA del panel y logs de fallos anonimizados.
---

# Auth, Seguridad, RBAC, 2FA y Logs

- **Auth**: Azuriom, Microsoft ([Portal Azure / Entra ID](https://portal.azure.com/) — Application ID) o Híbrido.
- **Mantenimiento y Whitelist**: *Instancias → Whitelist / Maintenance* vs *Servidor y Config → Mantenimiento global*.
- **Solo Panel v2**: **RBAC** (roles/permisos), **2FA (TOTP QR)** y **Logs de auditoría** (IP click-to-reveal + purga automática). Azuriom ya gestiona esto de forma nativa en el plugin.
- **Panel y Plugin**: **Logs de fallos anonimizados** enviados vía Rust con ID de soporte `CC-XXXX-XXXX`.

![RBAC del Panel](/img/v2/panel-rbac.png)
![Logs de auditoría](/img/v2/panel-audit-logs.png)
![Logs de jugadores](/img/v2/panel-player-logs.png)
