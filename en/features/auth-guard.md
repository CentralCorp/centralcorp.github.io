---
title: "Auth-Guard: protect your server (anti-spoofing & official launcher)"
description: Simple, complete guide to installing and configuring CentralCorp Auth-Guard on your panel/plugin, Minecraft server (Forge, Fabric, NeoForge, Velocity, Paper, BungeeCord), and launcher.
---

# CentralCorp Auth-Guard: complete beginner guide

**[CentralCorp Auth-Guard](https://github.com/CentralCorp/centralcorp-auth-guard)** is a security system that automatically checks **two things** the moment a player tries to join your Minecraft server:

1. **They are really using YOUR official launcher** (not another launcher or a modified copy).
2. **They really own their username** (nobody can steal an admin's or another player's name, even in offline mode / `online-mode=false` or Hybrid mode!).

::: tip In plain English
Think of it like a **single-use movie ticket**: every time a player connects, your launcher secretly requests a signed ticket from your panel or plugin. Your Minecraft server checks that ticket before letting the player inside. No valid ticket (or a reused one)? The door stays closed with a clear message!
:::

![Auth-Guard configuration in the panel](/img/v2/en/panel-auth-guard.webp)

---

## Step 1: Enable Auth-Guard in the Panel or Plugin

1. Open **Server & Config → Auth-Guard** *(panel)* or **Configuration → Auth-Guard** *(Azuriom plugin)*.
2. Toggle on **Enable Auth-Guard**.
3. Pick the **Default mode**:
   - **`Strict`** *(recommended, default)*: blocks any player who doesn't join from the official launcher with a valid ticket.
   - **`Permissive`**: lets players without a ticket join while still verifying those who have one (handy during a rollout or test phase).
   - **`Off`**: disables protection.
4. *(Recommended in Hybrid mode)* Keep **Block Azuriom accounts using an official Microsoft/Mojang username** enabled: this stops an Azuriom player from claiming a username already owned by a real Microsoft account!
5. *(Optional)* Set a **Minimum launcher version** (e.g., `5.0.0`) to require players to update their launcher before playing.
6. Click **Save**.

### Create the signing key & server token

1. In the **Signing Keys** tab, make sure an **Active** key exists (otherwise click **Generate / Rotate**).
2. In the **Server Tokens** tab:
   - Give it a clear name (e.g., `Survival Server`).
   - Leave instances empty to allow all of them, or pick only the specific instance.
   - Click **Create** and **copy the token right away** (it won't be shown in full again!):
     - On **Panel v2**, it starts with **`cc_ag_...`**
     - On the **Azuriom Plugin**, it starts with **`ccag_srv_...`**

::: tip Per-instance mode
You can set a different mode for a specific instance (e.g., `Strict` on Survival, `Permissive` on a test server) right inside **Instances → Edit instance → Auth-Guard Mode**.
:::

---

## Step 2: Download the right `.jar` file

Go to the **[CentralCorp Auth-Guard Releases](https://github.com/CentralCorp/centralcorp-auth-guard/releases)** page and download **only the file matching your server**:

| Server type | Supported versions | File to download | Where to place it |
|---|---|---|---|
| **Fabric** | `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-fabric-<version>-1.0.0.jar` | Server `mods/` folder **AND** launcher `mods/` folder |
| **NeoForge** | `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.5`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-neoforge-<version>-1.0.0.jar` | Server `mods/` folder **AND** launcher `mods/` folder |
| **Forge** | `1.7.10`, `1.12.2`, `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.21.1`, `1.21.4`, `1.21.8` | `centralcorp-auth-guard-forge-<version>-1.0.0.jar` | Server `mods/` folder **AND** launcher `mods/` folder |
| **Velocity** *(recommended for Paper)* | `3.3+ / 3.4` | `centralcorp-auth-guard-velocity-1.0.0.jar` | Velocity proxy `plugins/` folder |
| **Paper** | `1.21+` | `centralcorp-auth-guard-paper-1.0.0.jar` | Paper server `plugins/` folder |
| **BungeeCord** | `1.21` | `centralcorp-auth-guard-bungeecord-1.0.0.jar` | BungeeCord proxy `plugins/` folder |

::: warning Important for modded servers (Forge / Fabric / NeoForge)
Don't forget to put the **exact same `.jar` file** in both places:
- inside your **Minecraft server's** `mods/` folder, **AND**
- inside your instance's `mods/` folder in the **Panel/Plugin File Manager** (so players download it automatically).
:::

::: tip Using Paper?
On a standalone Paper server, verification happens right after login (the player is frozen until verified). To block unverified players **before** they even enter the world (maximum security), put a **Velocity** proxy in front of Paper with `centralcorp-auth-guard-velocity-1.0.0.jar`.
:::

---

## Step 3: Edit `centralcorp-auth-guard.properties`

Start your server once to generate the config file, then open it:
- **Forge / Fabric / NeoForge**: `config/centralcorp-auth-guard.properties`
- **Velocity / Paper / BungeeCord**: `plugins/CentralCorpAuthGuard/centralcorp-auth-guard.properties` (or `plugins/centralcorp-auth-guard/`)

Simply replace the values below with your own:

```properties
mode=STRICT
instance=survival
verify_url=https://panel.yoursite.com/utils/auth-guard/verify
jwks_url=https://panel.yoursite.com/utils/auth-guard/jwks
server_token=PASTE_YOUR_TOKEN_HERE
min_launcher_version=5.0.0
allow_offline_fallback=true
clock_skew_seconds=5
connect_timeout_ms=3000
read_timeout_ms=5000
auth_timeout_seconds=8
fail_closed_on_error=true
```

### Simple explanation of each line

| Setting | What it means in plain English |
|---|---|
| `mode` | `STRICT` (blocks intruders) or `PERMISSIVE` (test without blocking). |
| `instance` | Your instance's exact **slug** (e.g., `survival`, visible under *Instances*). |
| `verify_url` | Verification URL shown under **Auth-Guard → Endpoints** (double-check the **`https://`** double slash!). |
| `jwks_url` | Public keys URL shown in the same place under **Auth-Guard**. |
| `server_token` | The secret token you copied in Step 1 (`cc_ag_...` or `ccag_srv_...`). |
| `min_launcher_version` | Minimum allowed launcher version (leave blank to allow any version). |
| `allow_offline_fallback` | `true` = if your website is briefly down, the server can still verify tickets using the cached key. |
| `auth_timeout_seconds` | Seconds to wait before kicking a player who hasn't responded (8s recommended). |
| `fail_closed_on_error` | `true` = when in doubt or on a critical error, block entry (safer). |

Restart your Minecraft server: you will see a console message confirming **CentralCorp Auth-Guard** is loaded!

---

## Step 4: Customize the kick messages shown in Minecraft

Instead of a plain `"Disconnected"`, you can show players clear, friendly messages right inside `centralcorp-auth-guard.properties`:

```properties
use_server_kick_messages=true
kick_message_missing=Please launch the game using the official launcher. [{code}]
kick_message_timeout=No authentication response received. Keep the launcher open and make sure the mod is installed. [{code}]
kick_message_invalid=Authentication denied ({code}). Please relaunch the game through the official launcher.
kick_message_expired=Your login ticket has expired ({code}). Please relaunch the game through the official launcher.
kick_message_replayed=This login ticket has already been used ({code}). Keep the launcher open so you can reconnect.
kick_message_outdated=Your launcher is out of date ({code}). Please update to version {min_version} or newer.
kick_message_manifest=Unofficial launcher build detected ({code}). Please download the official version.
kick_message_panel_unreachable=The authentication service is temporarily unavailable ({code}). Please try again in a moment.
kick_message_username_reserved=This username belongs to an official Microsoft account ({code}). Please sign in with Microsoft or choose another username.
kick_message_banned=Your account is banned from this server ({code}).
kick_message_maintenance=The server is currently under maintenance ({code}).
kick_message_not_whitelisted=Your account is not whitelisted on this server ({code}).
```

**Placeholders you can use automatically:**
- `{code}`: short technical error code (helpful for support)
- `{username}`: player's username
- `{instance}`: instance slug/identifier
- `{min_version}`: minimum required launcher version

---

## Tip: let players leave and rejoin without restarting Minecraft

In the player's **Launcher Settings**, the local auto-renewal service stays active as long as the launcher remains open (or in *Close everything* mode). Whenever a player disconnects and clicks *Join* again, the mod automatically asks the launcher for a **fresh new ticket**.

---

## Quick troubleshooting (common errors)

| Console message | Most common cause | Fix |
|---|---|---|
| `panel_unreachable` / `Failed to select a proxy` | Typo in `verify_url` (e.g., `https:/` instead of `https://`) or unreachable site | Double-check that it has **`https://`** and test the URL from your host. |
| `missing_ticket` / `missing_ticket_timeout` | Player isn't using the official launcher, or the client mod isn't in `mods/` | Make sure the `.jar` is in the launcher's `mods/` folder and relaunch from it. |
| `ticket_replayed` | Player disconnected and rejoined after their launcher closed right after launch | Keep the launcher open in the background so it can issue a fresh ticket automatically. |
| `username_reserved_microsoft` | In Hybrid mode, the Azuriom account uses a username owned by a real Microsoft account | The player should either sign in with their Microsoft account or pick a different username. |
| `uuid_mismatch` | `online-mode` / UUID mismatch between the panel and the server | Check that you're on the latest panel/plugin version and Microsoft auth is configured properly. |
| `token rejected` | Wrong `server_token` copied | Generate a new token in **Auth-Guard → Server Tokens** (`cc_ag_...` on panel, `ccag_srv_...` on plugin). |
