---
title: "Discord Rich Presence (RPC)"
description: Simple guide to displaying your server and active instance in your players' Discord status.
---

# Discord Rich Presence (RPC)

Automatically show **"Playing MyServer — Survival Modded"** on your players' Discord profiles, complete with your logo and clickable buttons!

![Discord Rich Presence configuration](/img/v2/en/panel-rpc.webp)

## 1. Create your Discord app (free)

1. Go to the **[Discord Developer Portal](https://discord.com/developers/applications)**.
2. Click **New Application** and type your server's name.
3. Under **General Information**, copy the **Application ID** (a long string of digits).
4. Go to **Rich Presence → Art Assets** and upload your images (e.g., `logo`, `survival`). Make sure to note the **exact name** of each image.

## 2. Configure it in CentralCorp (Panel or Plugin)

1. Open **Server & Config → Discord RPC** *(panel)* or **Configuration → Discord RPC** *(plugin)*.
2. Enable RPC and paste your **Application ID**.
3. Fill in your text lines (`Details`, `State`). Tip: write **`{instance}`** to automatically display the name of the server the player launched!
4. Enter the **exact name** of your images (large and small) and your buttons (e.g., *Join Discord*, *Website*).
5. Click **Save**.

::: tip Image not showing up yet?
Discord sometimes takes 5 to 10 minutes to display a newly uploaded image from *Art Assets*.
:::
