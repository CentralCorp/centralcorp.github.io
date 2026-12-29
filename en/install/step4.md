---
title: "Step 4: Step-by-step configuration"
description: Beginner guide with screenshots to configure your instances, Loader (Vanilla/Forge/Fabric/LegacyFabric/NeoForge/Quilt), files, Ignore list, Whitelist, Maintenance, and Auth-Guard.
---

# Step 4: Step-by-step configuration

Once logged into your **Panel** (or your **Azuriom Plugin**), follow these steps in order. **The menus and labels are now identical on both!**

## 1. Create and edit an instance

Go to **Instances**. One instance = one server or modpack (e.g., *Survival Modded*, *Vanilla+*).

![CentralCorp instances management](/img/v2/en/panel-instances.webp)

Click **Edit** to configure the name, icon, background image, linked Minecraft server, auto-connect (`Auto-connect`), and the **Auth-Guard mode** specific to this instance:

![Edit an instance](/img/v2/en/panel-instance-edit.webp)

::: tip Active instance selector
At the top of the screen, you can choose which instance you're working on before heading into *Loader*, *Optional Mods*, *Ignore*, *Whitelist*, or *Maintenance*.
:::

## 2. Set the Minecraft version, Loader, Java, and RAM

Open the **Loader** tab:
- **Minecraft version**: e.g., `1.20.1`, `1.21.1`, `1.12.2`.
- **Loader type**:
  - **`Vanilla`**: no mods (build settings hide automatically).
  - **`Forge`**, **`Fabric`**, **`NeoForge`**, **`Quilt`**: pick the build version from the dropdown menu.
  - **`LegacyFabric`**: **only works for Minecraft `1.13.2` and older** (e.g., `1.8.9`, `1.12.2`). For `1.20.1` or newer, use **Fabric**.
- **Java version**: leave blank for auto-detection, or force `8`, `17`, or `21`.
- **Min / max RAM**: e.g., `2048` / `4096` MB (or `4096` / `8192` for a large modpack).
- **Embedded Java**: lets the launcher download the right Java version automatically for each player.
- **Strict file verification**: prevents players from sneaking in cheat mods.

![Loader and RAM configuration](/img/v2/en/panel-loader.webp)

## 3. Upload your files & configure `Ignore`

Open the **File Manager** (already built in—no external plugin needed!) to upload your `mods/`, `config/`, `resourcepacks/`, and `shaderpacks/` folders.

Then, in the **Ignore** tab, browse your instance's files and click:
- **Select** to **exclude** a file from syncing (e.g., `options.txt` or `shaderpacks` so players keep their own graphics settings).
- **Deselect** to include it again.

![Ignore file browser](/img/v2/en/panel-ignore.webp)

## 4. Set up the Whitelist

Go to **Instances → Whitelist**:
1. Toggle on **Enable whitelist for this instance**.
2. Choose the **Scope**: only the **Active instance** or **Global** (all instances).
3. Add whoever you want in 4 ways:
   - **Manual usernames** (separated by commas or line breaks).
   - **Manual roles**.
   - **Registered Microsoft players** (searchable checkboxes).
   - **Azuriom users & roles** (native in the plugin, or via API-Extender in the panel).

![Whitelist management](/img/v2/en/panel-whitelist.webp)

## 5. Global Maintenance vs Per-instance Maintenance

- **Per-instance Maintenance** (*Instances → Maintenance*): closes **a single instance** (handy when updating one server without locking out the others).
- **Global Maintenance** (*Server & Config → Global Maintenance*): closes **the entire launcher**.

In both cases, you can:
- write a custom message,
- check the **roles** allowed to bypass it,
- directly check **Microsoft players** AND **Azuriom users** (or type a username manually).

![Per-instance maintenance with Microsoft player selection](/img/v2/en/panel-maintenance.webp)

## 6. Protect your server with Auth-Guard

Before opening to the public, enable **[Auth-Guard](/en/features/auth-guard)** to make sure nobody can spoof a username or bypass your official launcher!

## 7. Additional guides

- [UI Studio (customize the whole launcher without coding)](/en/features/ui-studio)
- [CurseForge (install mods and modpacks in 1 click)](/en/features/curseforge)
- [Cloudflare R2 CDN (fast, free downloads)](/en/features/cdn-r2)
- [Auth, RBAC, 2FA & Anonymized Logs](/en/features/auth-and-security)
- [Discord Rich Presence](/en/features/discord-rpc)

When everything is ready, continue to [Step 5: Build and distribute your Launcher](/en/install/step5).
