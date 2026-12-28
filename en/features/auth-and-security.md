---
title: "Auth, RBAC, 2FA, Audit & Player Logs"
description: Configure Azuriom/Microsoft/Hybrid authentication, maintenance, panel RBAC, TOTP 2FA, audit logs, and anonymized player crash logs.
---

# Auth, Security, RBAC, 2FA & Logs

## 1. Authentication Modes
- **Azuriom**: native in the Azuriom plugin, or via `API-extender` on the standalone panel.
- **Microsoft**: register an app in the **[Microsoft Azure / Entra ID Portal](https://portal.azure.com/)** → *App registrations* and paste the **Application (client) ID**.
- **Hybrid (`both`)**: lets players choose between Azuriom and Microsoft on the login screen.

## 2. Maintenance & Whitelist
- **Global Maintenance**: *Server & Config → Global Maintenance*.
- **Per-instance Maintenance**: *Instances → Maintenance*.
- **Whitelist**: *Instances → Whitelist*.

## 3. RBAC, 2FA & Audit Logs *(Panel only)*
Azuriom already provides user/role/2FA/log management natively for the plugin. **CentralCorp Panel v2** adds:
- **RBAC**: create panel users and custom roles with granular permissions (last admin protected).
- **2FA (TOTP)**: Google/Microsoft Authenticator QR code setup, recovery codes, optional forced 2FA, and admin reset.
- **Audit Logs**: action history with **click-to-reveal IP** and configurable **auto-purge retention**.

![Panel RBAC Roles](/img/v2/panel-rbac.png)
![Panel Audit Logs](/img/v2/panel-audit-logs.png)

## 4. Anonymized Player Crash Logs (`CC-XXXX-XXXX`)
Available on **both Panel v2 and Azuriom Plugin**: players view launcher + Minecraft logs with automatic masking (tokens, UUIDs, usernames, emails, IPs, local paths), submit them safely via Rust (zero CORS issues), and share the generated `CC-XXXX-XXXX` ID on Discord.

![Panel Player Logs](/img/v2/panel-player-logs.png)
