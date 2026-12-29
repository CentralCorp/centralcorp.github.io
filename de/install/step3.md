---
title: "Schritt 3: Panel oder Azuriom-Plugin installieren"
description: Schritt-für-Schritt-Anleitung zur Installation von CentralCorp Panel v2 über den automatischen Installer oder das Azuriom-Plugin sowie API-Extender, Skin API und Skin3D Viewer.
---

# Schritt 3: Panel oder Azuriom-Plugin installieren

Wähle **NUR EINE** der beiden folgenden Optionen:
- **Option A**: das **eigenständige Panel** (separat gehostet, kostenlos).
- **Option B**: das **Azuriom-Plugin** (direkt in deiner Azuriom-Website, 3,99€).

---

## Option A: Eigenständiges Panel (`centralpanel-v2`) installieren

1. Lade `installer.zip` aus dem neuesten Release von **[CentralCorp/Installer](https://github.com/CentralCorp/Installer/releases/latest)** herunter.
2. Lade `installer.zip` in das Webverzeichnis deiner **eigenen Subdomain** hoch (z. B. `https://panel.deineseite.de`) und entpacke das Archiv.
3. Öffne `https://panel.deineseite.de` in deinem Browser.
4. Wähle oben rechts deine Sprache (**Deutsch**, Français, English, Español, Русский).
5. Der Installer prüft automatisch PHP 8.2+ und lädt die neueste Version des Panels herunter.

![CentralCorp Installer überprüft das Hosting](/img/v2/de/installer.webp)

6. Wähle **SQLite** *(sofort einsatzbereit)* oder **MySQL / MariaDB** *(nicht zwingend erforderlich, aber für dauerhafte Installationen empfohlen)*.
7. Erstelle dein **erstes Administrator-Konto** (es besitzt standardmäßig alle Zugriffsrechte).

![Erstellung des Administrator-Kontos](/img/v2/de/admincr.webp)

::: danger Denk an die Sicherheit!
Öffne nach dem Einloggen oben rechts dein Profil und aktiviere **2FA (Google Authenticator oder Microsoft Authenticator)**.
:::

### Benötigte Azuriom-Plugins installieren (bei Azuriom- oder Hybrid-Modus)

Wenn sich deine Spieler über das eigenständige Panel mit ihrem **Azuriom-Konto** anmelden, installiere diese Plugins **auf deiner Azuriom-Website**:

1. Gehe auf deiner Azuriom-Website zu **Admin → Plugins**.
2. Suche und installiere:
   - **[API-Extender](https://market.azuriom.com/resources/167)** *(Pflicht für den Azuriom- / Hybrid-Modus beim eigenständigen Panel)* — erstelle in den Einstellungen von API-Extender einen API-Key und füge anschließend die URL deiner Azuriom-Website und diesen Key im CentralCorp Panel unter **System → Konfiguration** ein.
   - **[Skin API](https://market.azuriom.com/resources/18)** *(empfohlen, um Skins und Capes anzuzeigen/zu ändern)*.
   - **[Skin3D Viewer](https://market.azuriom.com/resources/148)** *(optional, für die 3D-Skin-Ansicht)*.
3. Aktiviere die Plugins unter **Admin → Plugins**.

*(Wenn du ausschließlich den **Microsoft-Modus** nutzt, brauchst du keines dieser Azuriom-Plugins!)*

---

## Option B: Azuriom-Plugin (`centralcorp-panel-plugin`) installieren

1. Kaufe und lade das Plugin (privat, **3,99€**) ausschließlich über den **[Azuriom Market](https://market.azuriom.com/resources/163)** herunter.
2. Installiere es direkt über **Admin → Plugins** in Azuriom mit deinem Azuriom-Website-Schlüssel.
3. Klicke auf **Aktivieren**.
4. **Das war's schon!**
   - ❌ **Kein `API-Extender` nötig** (das Plugin ist bereits Teil von Azuriom).
   - ❌ **Kein externes `filemanager`-Plugin nötig** (der moderne Dateimanager ist **bereits integriert**!).
5. *(Empfohlen, wenn du Azuriom- / Hybrid-Konten nutzt)*: Installiere und aktiviere **[Skin API](https://market.azuriom.com/resources/18)** und optional **[Skin3D Viewer](https://market.azuriom.com/resources/148)** unter **Admin → Plugins**.

---

Weiter zu [Schritt 4: Server und Instanzen konfigurieren](/de/install/step4).
