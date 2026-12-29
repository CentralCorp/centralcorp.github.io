---
title: "Authentication, RBAC, 2FA, Maintenance & Logs"
description: Simple guide to setting up Azuriom/Microsoft/Hybrid login, maintenance with Microsoft players, panel RBAC/2FA, and anonymized logs.
---

# Auth, Security, RBAC, 2FA & Logs

## 1. Choose how your players sign in

In general settings, CentralCorp offers **3 login modes**:
- **Azuriom**: players sign in with their account from your Azuriom website *(native in the plugin, or via [API-Extender](https://market.azuriom.com/resources/167) on the standalone panel)*.
- **Microsoft**: players sign in with their official Microsoft/Minecraft account.
- **Hybrid (`both`)**: both buttons appear side by side so players can choose.

### Enable Microsoft login (free on Azure)

1. Sign in to the **[Microsoft Azure Portal](https://portal.azure.com/)** → **App registrations** → **New registration**.
2. Choose *Personal Microsoft accounts* (or *Multitenant + personal*).
3. Copy the **Application (client) ID**.
4. Paste it into the **General Settings** of your panel or plugin.

### Protect your server from fake launchers & username spoofing

Enable **[CentralCorp Auth-Guard](/en/features/auth-guard)** to block anyone who isn't using your official launcher or tries to steal another player's Microsoft username in Hybrid mode!

## 2. Global Maintenance, Per-instance Maintenance & Whitelist

- **Global Maintenance** (*Server & Config → Global Maintenance*): closes the entire launcher with a custom message.
- **Per-instance Maintenance** (*Instances → Maintenance*): closes only one specific instance.
- **Whitelist** (*Instances → Whitelist*): allows only selected players or roles (**Instance** or **Global** scope).
- On both the **panel** and the **plugin**, you can directly select:
  - **roles** (panel or Azuriom),
  - **registered Microsoft players** (searchable list),
  - **Azuriom users**,
  - or type a **username / role manually**.

![Global maintenance with Microsoft player selection](/img/v2/en/panel-security.webp)

![Microsoft players management](/img/v2/en/panel-players.webp)

## 3. Advanced Panel Security *(Standalone Panel only)*

*(On the Azuriom plugin, staff accounts, roles, 2FA, and audit logs are already handled by Azuriom.)*

### Roles & permissions (RBAC)
Create accounts for your moderators or developers and check **exactly** what they can view or edit (Instances, CurseForge, CDN, UI Studio, Player Logs, etc.). The last administrator cannot be accidentally deleted.

![RBAC roles and permissions](/img/v2/en/panel-rbac.webp)

### Two-factor authentication (2FA / TOTP)
Every staff member can enable **Google Authenticator** or **Microsoft Authenticator** by scanning a QR code in their profile (with recovery codes). Admins can also **require 2FA** for specific accounts.

### Admin audit logs
Every important action is recorded (who, when, what) with the IP address **hidden by default** (click to reveal) and **automatic cleanup** after X days.

![Panel audit logs](/img/v2/en/panel-audit-logs.webp)

## 4. Anonymized player crash logs (`CC-XXXX-XXXX`)

Available on both **Panel v2** and the **Azuriom Plugin**:
- In **Settings → Logs** inside the launcher, players can view their logs with **all private data replaced by `***`** (tokens, UUIDs, usernames, emails, IPs, and Windows/Linux/macOS file paths).
- Clicking **Send logs** generates a unique code (e.g., `CC-8F3K-92M1`).
- The player just shares that code in a Discord ticket and you can pull up their report right away in **Player Logs**!

![Anonymized player logs](/img/v2/en/panel-player-logs.webp)
