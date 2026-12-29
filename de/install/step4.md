---
title: "Schritt 4: Schritt-für-Schritt-Konfiguration"
description: Einfacher Guide mit Screenshots für Instanzen, Loader (Vanilla/Forge/Fabric/LegacyFabric/NeoForge/Quilt), Dateien, Ignore, Whitelist, Wartung und Auth-Guard.
---

# Schritt 4: Schritt-für-Schritt-Konfiguration

Sobald du in deinem **Panel** (oder deinem **Azuriom-Plugin**) angemeldet bist, folge einfach dieser Reihenfolge. **Menüs und Texte sind jetzt in beiden Varianten identisch!**

## 1. Eine Instanz erstellen und bearbeiten

Gehe zu **Instanzen**. Eine Instanz entspricht einem Server oder einem Modpack (z. B. *Survival Modded*, *Vanilla+*).

![Instanzverwaltung in CentralCorp](/img/v2/de/panel-instances.webp)

Klicke auf **Bearbeiten**, um Namen, Icon, Hintergrundbild, verknüpften Minecraft-Server, automatischen Verbindungsaufbau (`Auto-connect`) und den **Auth-Guard-Modus** speziell für diese Instanz festzulegen:

![Eine Instanz bearbeiten](/img/v2/de/panel-instance-edit.webp)

::: tip Auswahl der aktiven Instanz
Oben auf dem Bildschirm kannst du die gewünschte Instanz auswählen, bevor du zu *Loader*, *Optionale Mods*, *Ignore*, *Whitelist* oder *Wartung* wechselst.
:::

## 2. Minecraft-Version, Loader, Java und RAM einstellen

Öffne den Tab **Loader**:
- **Minecraft-Version**: z. B. `1.20.1`, `1.21.1`, `1.12.2`.
- **Loader-Typ**:
  - **`Vanilla`**: ohne Mods (Build-Einstellungen werden automatisch ausgeblendet).
  - **`Forge`**, **`Fabric`**, **`NeoForge`**, **`Quilt`**: Wähle die gewünschte Build-Version im Dropdown-Menü.
  - **`LegacyFabric`**: **funktioniert nur für Minecraft `1.13.2` und älter** (z. B. `1.8.9`, `1.12.2`). Für `1.20.1` oder neuer wähle bitte **Fabric**.
- **Java-Version**: Leer lassen für automatische Erkennung, oder fest `8`, `17` bzw. `21` vorgeben.
- **RAM min / max**: z. B. `2048` / `4096` MB (oder `4096` / `8192` für ein großes Modpack).
- **Integriertes Java**: Der Launcher lädt automatisch die passende Java-Version für den Spieler herunter.
- **Strenge Dateiprüfung**: Verhindert, dass Spieler unerlaubte Cheat-Mods hinzufügen.

![Loader- und RAM-Konfiguration](/img/v2/de/panel-loader.webp)

## 3. Dateien hochladen & `Ignore` konfigurieren

Öffne den **Dateimanager** (bereits integriert, ohne externes Plugin!), um deine Ordner `mods/`, `config/`, `resourcepacks/` und `shaderpacks/` hochzuladen.

Durchsuche anschließend im Tab **Ignore** die Dateien der Instanz und klicke auf:
- **Auswählen**, um eine Datei von der Synchronisation **auszuschließen** (z. B. `options.txt` oder `shaderpacks`, damit Spieler ihre eigenen Grafikeinstellungen behalten).
- **Abwählen**, um sie wieder einzuschließen.

![Ignore-Dateiexplorer](/img/v2/de/panel-ignore.webp)

## 4. Whitelist einrichten

Gehe zu **Instanzen → Whitelist**:
1. Aktiviere den Schalter **Whitelist für diese Instanz aktivieren**.
2. Wähle die **Reichweite**: nur für die **aktive Instanz** oder **Global** (alle Instanzen).
3. Füge Spieler auf 4 Wegen hinzu:
   - **Manuelle Spielernamen** (durch Komma oder Zeilenumbruch getrennt).
   - **Manuelle Rollen**.
   - **Registrierte Microsoft-Spieler** (Kontrollkästchen mit Suche).
   - **Azuriom-Nutzer & -Rollen** (nativ im Plugin oder per API-Extender im Panel).

![Whitelist-Verwaltung](/img/v2/de/panel-whitelist.webp)

## 5. Globale Wartung vs. Wartung pro Instanz

- **Wartung pro Instanz** (*Instanzen → Wartung*): Sperrt **nur eine einzelne Instanz** (praktisch, um einen Server zu aktualisieren, ohne andere zu blockieren).
- **Globale Wartung** (*Server & Config → Globale Wartung*): Sperrt **den gesamten Launcher**.

In beiden Fällen kannst du:
- eine eigene Nachricht schreiben,
- **Rollen** auswählen, die die Wartung umgehen dürfen (*Bypass*),
- **Microsoft-Spieler** UND **Azuriom-Nutzer** direkt anhaken (oder einen Spielernamen manuell eintragen).

![Wartung pro Instanz mit Auswahl der Microsoft-Spieler](/img/v2/de/panel-maintenance.webp)

## 6. Deinen Server mit Auth-Guard schützen

Bevor du deinen Server öffentlich freigibst, aktiviere **[Auth-Guard](/de/features/auth-guard)**, damit niemand einen Spielernamen fälschen oder deinen offiziellen Launcher umgehen kann!

## 7. Weiterführende Guides

- [UI Studio (den gesamten Launcher ohne Code anpassen)](/de/features/ui-studio)
- [CurseForge (Mods und Modpacks mit 1 Klick installieren)](/de/features/curseforge)
- [Cloudflare R2 CDN (schnelle und kostenlose Downloads)](/de/features/cdn-r2)
- [Auth, RBAC, 2FA & anonymisierte Logs](/de/features/auth-and-security)
- [Discord Rich Presence](/de/features/discord-rpc)

Wenn alles bereit ist, gehe weiter zu [Schritt 5: Launcher kompilieren und verteilen](/de/install/step5).
