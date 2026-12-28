---
title: "Discord Rich Presence (RPC)"
description: Create your Discord application and configure global or per-instance Rich Presence in CentralCorp.
---

# Discord Rich Presence (RPC)

1. Open the **[Discord Developer Portal](https://discord.com/developers/applications)** → **New Application**.
2. Copy the **Application ID** (Client ID).
3. Under **Rich Presence → Art Assets**, upload your icons and note their exact asset keys.
4. In **Server & Config → Discord RPC** (panel) or **Discord RPC** (plugin), enable RPC, paste the Application ID, image keys, and texts. Use **`{instance}`** to inject the active instance name dynamically.
5. Optionally override texts and image keys per instance.
