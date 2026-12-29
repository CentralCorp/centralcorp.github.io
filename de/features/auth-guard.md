---
title: "Auth-Guard: deinen Server schützen (Anti-Spoofing & offizieller Launcher)"
description: Einfacher und vollständiger Guide zur Installation und Konfiguration von CentralCorp Auth-Guard auf Panel/Plugin, Minecraft-Server (Forge, Fabric, NeoForge, Velocity, Paper, BungeeCord) und Launcher.
---

# CentralCorp Auth-Guard: kompletter Einsteiger-Guide

**[CentralCorp Auth-Guard](https://github.com/CentralCorp/centralcorp-auth-guard)** ist ein Sicherheitssystem, das automatisch **zwei Dinge** prüft, sobald ein Spieler deinen Minecraft-Server betreten möchte:

1. **Er nutzt wirklich DEINEN offiziellen Launcher** (keinen fremden oder manipulierten Launcher).
2. **Er ist wirklich der Besitzer seines Namens** (niemand kann den Namen eines Admins oder eines anderen Spielers klauen – auch nicht im Offline-Modus / `online-mode=false` oder im Hybrid-Modus!).

::: tip Einfach erklärt
Stell dir ein **einmaliges Kinoticket** vor: Bei jeder Verbindung fordert dein Launcher geheim ein signiertes Ticket bei deinem Panel/Plugin an. Dein Minecraft-Server prüft dieses Ticket, bevor er den Spieler hereinlässt. Ohne gültiges Ticket (oder wenn es bereits benutzt wurde) bleibt die Tür mit einer klaren Nachricht geschlossen!
:::

![Auth-Guard-Konfiguration im Panel](/img/v2/de/panel-auth-guard.webp)

---

## Schritt 1: Auth-Guard im Panel oder Plugin aktivieren

1. Öffne **Server & Config → Auth-Guard** *(Panel)* oder **Konfiguration → Auth-Guard** *(Azuriom-Plugin)*.
2. Aktiviere den Schalter **Auth-Guard aktivieren**.
3. Wähle den **Standardmodus**:
   - **`Strict`** *(empfohlen, Standardwert)*: Blockiert jeden Spieler, der nicht über den offiziellen Launcher mit gültigem Ticket kommt.
   - **`Permissive`**: Lässt Spieler ohne Ticket herein, prüft aber diejenigen, die eines senden (praktisch für Übergangsphasen oder Tests).
   - **`Off`**: Deaktiviert den Schutz.
4. *(Empfohlen im Hybrid-Modus)* Lass die Option **Azuriom-Konten blockieren, die einen offiziellen Microsoft-/Mojang-Namen nutzen** aktiviert: Sie verhindert, dass ein Azuriom-Spieler den Namen eines echten Microsoft-Kontos verwendet!
5. *(Optional)* Trage eine **Mindestversion des Launchers** ein (z. B. `5.0.0`), damit Spieler ihren Launcher vor dem Spielen aktualisieren müssen.
6. Klicke auf **Speichern**.

### Signierschlüssel & Server-Token erstellen

1. Prüfe im Tab **Signierschlüssel**, ob ein **aktiver** Schlüssel vorhanden ist (falls nicht, klicke auf **Erzeugen / Rotieren**).
2. Im Tab **Server-Tokens**:
   - Vergib einen klaren Namen (z. B. `Survival-Server`).
   - Lass die Instanzen leer, um alle zu erlauben, oder wähle nur die gewünschte Instanz aus.
   - Klicke auf **Erstellen** und **kopiere den Token sofort** (er wird danach nicht mehr vollständig angezeigt!):
     - Im **Panel v2** beginnt er mit **`cc_ag_...`**
     - Im **Azuriom-Plugin** beginnt er mit **`ccag_srv_...`**

::: tip Modus pro Instanz
Du kannst für eine bestimmte Instanz einen eigenen Modus festlegen (z. B. `Strict` auf Survival, `Permissive` auf einem Testserver) — direkt unter **Instanzen → Instanz bearbeiten → Auth-Guard-Modus**.
:::

---

## Schritt 2: Die richtige `.jar`-Datei herunterladen

Gehe auf die Seite **[CentralCorp Auth-Guard Releases](https://github.com/CentralCorp/centralcorp-auth-guard/releases)** und lade **nur die Datei passend zu deinem Server** herunter:

| Servertyp | Unterstützte Versionen | Datei zum Herunterladen | Wo ablegen? |
|---|---|---|---|
| **Fabric** | `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-fabric-<version>-1.0.0.jar` | Ordner `mods/` des Servers **UND** des Launchers |
| **NeoForge** | `1.20.4`, `1.20.6`, `1.21.1`, `1.21.4`, `1.21.5`, `1.21.8`, `1.21.11`, `26.1.2`, `26.2`, `26.3` | `centralcorp-auth-guard-neoforge-<version>-1.0.0.jar` | Ordner `mods/` des Servers **UND** des Launchers |
| **Forge** | `1.7.10`, `1.12.2`, `1.16.5`, `1.18.2`, `1.19.2`, `1.19.4`, `1.20.1`, `1.20.4`, `1.21.1`, `1.21.4`, `1.21.8` | `centralcorp-auth-guard-forge-<version>-1.0.0.jar` | Ordner `mods/` des Servers **UND** des Launchers |
| **Velocity** *(empfohlen für Paper)* | `3.3+ / 3.4` | `centralcorp-auth-guard-velocity-1.0.0.jar` | Ordner `plugins/` des Velocity-Proxys |
| **Paper** | `1.21+` | `centralcorp-auth-guard-paper-1.0.0.jar` | Ordner `plugins/` des Paper-Servers |
| **BungeeCord** | `1.21` | `centralcorp-auth-guard-bungeecord-1.0.0.jar` | Ordner `plugins/` des BungeeCord-Proxys |

::: warning Wichtig für Mod-Server (Forge / Fabric / NeoForge)
Vergiss nicht, **dieselbe `.jar`-Datei** an beiden Orten abzulegen:
- im Ordner `mods/` deines **Minecraft-Servers**, **UND**
- im Ordner `mods/` deiner Instanz im **Dateimanager des Panels/Plugins** (damit deine Spieler sie automatisch herunterladen).
:::

::: tip Du nutzt Paper?
Auf einem einzelnen Paper-Server findet die Prüfung direkt nach dem Join statt (der Spieler wird eingefroren, bis er verifiziert ist). Für eine Blockierung **noch vor** dem Betreten der Welt (maximale Sicherheit) schalte einen **Velocity**-Proxy mit dem Plugin `centralcorp-auth-guard-velocity-1.0.0.jar` vor Paper.
:::

---

## Schritt 3: Die Datei `centralcorp-auth-guard.properties` anpassen

Starte den Server einmal, damit die Konfigurationsdatei automatisch erstellt wird, und öffne sie anschließend:
- **Forge / Fabric / NeoForge**: `config/centralcorp-auth-guard.properties`
- **Velocity / Paper / BungeeCord**: `plugins/CentralCorpAuthGuard/centralcorp-auth-guard.properties` (oder `plugins/centralcorp-auth-guard/`)

Ersetze einfach die Werte unten durch deine eigenen:

```properties
mode=STRICT
instance=survival
verify_url=https://panel.deineseite.de/utils/auth-guard/verify
jwks_url=https://panel.deineseite.de/utils/auth-guard/jwks
server_token=DEINEN_TOKEN_HIER_EINFUEGEN
min_launcher_version=5.0.0
allow_offline_fallback=true
clock_skew_seconds=5
connect_timeout_ms=3000
read_timeout_ms=5000
auth_timeout_seconds=8
fail_closed_on_error=true
```

### Einfache Erklärung jeder Zeile

| Zeile | Bedeutung in einfachem Deutsch |
|---|---|
| `mode` | `STRICT` (blockiert Unbefugte) oder `PERMISSIVE` (Testmodus ohne Blockieren). |
| `instance` | Der exakte **Slug** deiner Instanz (z. B. `survival`, sichtbar unter *Instanzen*). |
| `verify_url` | Prüf-Adresse aus **Auth-Guard → Endpoints** (achte genau auf den doppelten Schrägstrich **`https://`**!). |
| `jwks_url` | Adresse der öffentlichen Schlüssel an derselben Stelle in **Auth-Guard**. |
| `server_token` | Der geheime Token aus Schritt 1 (`cc_ag_...` oder `ccag_srv_...`). |
| `min_launcher_version` | Erlaubte Mindestversion des Launchers (leer lassen, um nicht zu filtern). |
| `allow_offline_fallback` | `true` = falls deine Website kurzzeitig nicht erreichbar ist, prüft der Server Tickets anhand des bereits gespeicherten Schlüssels. |
| `auth_timeout_seconds` | Wartezeit in Sekunden, bevor ein Spieler ohne Antwort getrennt wird (8s empfohlen). |
| `fail_closed_on_error` | `true` = im Zweifel oder bei kritischem Fehler wird der Zugang verweigert (sicherer). |

Starte deinen Minecraft-Server danach neu: In der Konsole erscheint eine Meldung, dass **CentralCorp Auth-Guard** geladen wurde!

---

## Schritt 4: Fehlermeldungen in Minecraft anpassen

Statt eines einfachen `"Disconnected"` kannst du deinen Spielern direkt in `centralcorp-auth-guard.properties` eine klare deutsche Nachricht anzeigen:

```properties
use_server_kick_messages=true
kick_message_missing=Bitte starte das Spiel über den offiziellen Launcher. [{code}]
kick_message_timeout=Keine Authentifizierungsantwort erhalten. Lass den Launcher geöffnet und prüfe, ob der Mod installiert ist. [{code}]
kick_message_invalid=Authentifizierung abgelehnt ({code}). Starte das Spiel über den offiziellen Launcher neu.
kick_message_expired=Dein Anmelde-Ticket ist abgelaufen ({code}). Starte das Spiel über den offiziellen Launcher neu.
kick_message_replayed=Dieses Ticket wurde bereits verwendet ({code}). Lass den Launcher geöffnet, damit du dich erneut verbinden kannst.
kick_message_outdated=Dein Launcher ist veraltet ({code}). Bitte aktualisiere ihn auf Version {min_version} oder neuer.
kick_message_manifest=Inoffizielle Launcher-Version erkannt ({code}). Bitte lade die offizielle Version herunter.
kick_message_panel_unreachable=Der Authentifizierungsdienst ist vorübergehend nicht erreichbar ({code}). Bitte versuche es gleich noch einmal.
kick_message_username_reserved=Dieser Name gehört zu einem offiziellen Microsoft-Konto ({code}). Melde dich mit Microsoft an oder wähle einen anderen Namen.
kick_message_banned=Dein Konto ist von diesem Server gebannt ({code}).
kick_message_maintenance=Der Server befindet sich derzeit im Wartungsmodus ({code}).
kick_message_not_whitelisted=Dein Konto steht nicht auf der Whitelist dieses Servers ({code}).
```

**Automatisch nutzbare Platzhalter:**
- `{code}`: kurzer technischer Code (hilfreich für den Support)
- `{username}`: Spielername
- `{instance}`: Kennung der Instanz
- `{min_version}`: benötigte Mindestversion

---

## Tipp: Spieler können den Server verlassen und neu beitreten, ohne Minecraft neu zu starten

In den **Launcher-Einstellungen** bleibt der lokale Server für die automatische Ticketerneuerung aktiv, solange der Launcher geöffnet ist (oder im Modus *Alles schließen*). Sobald ein Spieler den Server verlässt und erneut auf *Beitreten* klickt, holt sich der Mod automatisch ein **frisches neues Ticket** vom Launcher.

---

## Schnelle Fehlerbehebung (häufige Fehler)

| Meldung in der Konsole | Häufigste Ursache | Lösung |
|---|---|---|
| `panel_unreachable` / `Failed to select a proxy` | Tippfehler in `verify_url` (z. B. `https:/` statt `https://`) oder Seite nicht erreichbar | Prüfe, ob wirklich **`https://`** steht, und teste die URL von deinem Server-Hoster aus. |
| `missing_ticket` / `missing_ticket_timeout` | Spieler nutzt nicht den offiziellen Launcher oder der Client-Mod fehlt in `mods/` | Prüfe, ob die `.jar` im `mods/`-Ordner des Launchers liegt, und starte das Spiel über den Launcher neu. |
| `ticket_replayed` | Der Spieler hat den Server verlassen und neu betreten, während der Launcher bereits geschlossen wurde | Lass den Launcher im Hintergrund geöffnet, damit automatisch ein neues Ticket erstellt wird. |
| `username_reserved_microsoft` | Im Hybrid-Modus nutzt das Azuriom-Konto einen Namen, der bereits einem echten Microsoft-Konto gehört | Der Spieler muss sich entweder mit seinem Microsoft-Konto anmelden oder einen anderen Namen wählen. |
| `uuid_mismatch` | Problem mit `online-mode` / UUID zwischen Panel und Server | Prüfe, ob die neueste Version von Panel/Plugin installiert ist und das Microsoft-Konto korrekt konfiguriert wurde. |
| `token refusé` | Falscher `server_token` kopiert | Erstelle unter **Auth-Guard → Server-Tokens** einen neuen Token (`cc_ag_...` im Panel, `ccag_srv_...` im Plugin). |
