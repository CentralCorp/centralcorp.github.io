---
title: "Auth, RBAC, 2FA, Audit & Logs"
description: Azuriom, Microsoft Entra ID, Hybrid-Auth, Wartung, Panel-RBAC/2FA und anonymisierte Spieler-Logs.
---

# Auth, Sicherheit, RBAC, 2FA & Logs

- **Auth**: Azuriom, Microsoft ([Azure / Entra ID Portal](https://portal.azure.com/)) oder Hybrid.
- **Wartung & Whitelist**: *Instanzen → Whitelist / Wartung* vs *Server & Config → Globale Wartung*.
- **Nur Panel v2**: **RBAC**, **2FA (TOTP QR)** und **Audit-Logs** (IP per Klick anzeigen + automatische Bereinigung). Im Plugin übernimmt das Azuriom nativ.
- **Panel & Plugin**: **Anonymisierte Crash-Logs** (`CC-XXXX-XXXX`), sicher über Rust gesendet.

![RBAC](/img/v2/panel-rbac.png)
![Audit-Logs](/img/v2/panel-audit-logs.png)
![Spieler-Logs](/img/v2/panel-player-logs.png)
