---
title: "Step 3: Install the Panel or the Azuriom Plugin"
description: Step-by-step tutorial to install CentralCorp Panel v2 with the Automatic Installer or the Azuriom plugin, plus API-Extender, Skin API, and Skin3D Viewer.
---

# Step 3: Install the Panel or the Azuriom Plugin

Choose **only ONE** of the two options below:
- **Option A**: the **Standalone Panel** (hosted separately, free).
- **Option B**: the **Azuriom Plugin** (runs directly inside your Azuriom site, €3.99).

---

## Option A: Install the Standalone Panel (`centralpanel-v2`)

1. Download `installer.zip` from the latest release of **[CentralCorp/Installer](https://github.com/CentralCorp/Installer/releases/latest)**.
2. Upload and extract `installer.zip` into the web directory of your **dedicated subdomain** (e.g., `https://panel.yoursite.com`).
3. Open `https://panel.yoursite.com` in your browser.
4. Pick your language in the top-right corner (Français, **English**, Español, Deutsch, Русский).
5. The installer automatically checks for PHP 8.2+ and downloads the latest version of the panel.

![CentralCorp Installer checking web hosting](/img/v2/en/installer.webp)

6. Choose **SQLite** *(works out of the box)* or **MySQL / MariaDB** *(not required, recommended for long-term installations)*.
7. Create your **first Administrator account** (it has full access permissions by default).

![Administrator account creation](/img/v2/en/admincr.webp)

::: danger Don't forget security!
Once logged in, open your profile in the top-right corner and enable **2FA (Google Authenticator or Microsoft Authenticator)**.
:::

### Install the required Azuriom plugins (for Azuriom or Hybrid mode)

If your players sign in with their **Azuriom** account on the Standalone Panel, install these plugins **on your Azuriom website**:

1. Go to **Admin → Plugins** on your Azuriom website.
2. Search for and install:
   - **[API-Extender](https://market.azuriom.com/resources/167)** *(required for Azuriom / Hybrid mode on the Standalone Panel)* — generate an API key in API-Extender's settings, then paste your Azuriom site URL and that key into **System → Configuration** in your CentralCorp Panel.
   - **[Skin API](https://market.azuriom.com/resources/18)** *(recommended to display and update skins/capes)*.
   - **[Skin3D Viewer](https://market.azuriom.com/resources/148)** *(optional, for 3D skin rendering)*.
3. Enable them in **Admin → Plugins**.

*(If you only use **Microsoft** login mode, you do not need any of these Azuriom plugins!)*

---

## Option B: Install the Azuriom Plugin (`centralcorp-panel-plugin`)

1. Purchase and download the plugin (private, **€3.99**) exclusively on the **[Azuriom Market](https://market.azuriom.com/resources/163)**.
2. Install it directly from **Admin → Plugins** in Azuriom using your Azuriom site key.
3. Click **Enable**.
4. **That's it!**
   - ❌ **No need** for `API-Extender` (the plugin already runs inside Azuriom).
   - ❌ **No need** for an external `filemanager` plugin (the modern file manager is **already built in**!).
5. *(Recommended if you use Azuriom / Hybrid accounts)*: install and enable **[Skin API](https://market.azuriom.com/resources/18)** and optionally **[Skin3D Viewer](https://market.azuriom.com/resources/148)** from **Admin → Plugins**.

---

Continue to [Step 4: Configure your server and instances](/en/install/step4).
