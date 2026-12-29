---
title: "Authentifizierung, RBAC, 2FA, Wartung & Logs"
description: Einfacher Guide zur Einrichtung von Azuriom-/Microsoft-/Hybrid-Login, Wartung mit Microsoft-Spielern, RBAC/2FA im Panel und anonymisierten Logs.
---

# Auth, Sicherheit, RBAC, 2FA & Logs

## 1. Wählen, wie sich deine Spieler anmelden

In den allgemeinen Einstellungen bietet CentralCorp **3 Modi**:
- **Azuriom**: Spieler melden sich mit dem Konto deiner Azuriom-Website an *(nativ im Plugin oder über [API-Extender](https://market.azuriom.com/resources/167) im eigenständigen Panel)*.
- **Microsoft**: Spieler melden sich mit ihrem echten offiziellen Minecraft-/Microsoft-Konto an.
- **Hybrid (`both`)**: Beide Buttons erscheinen nebeneinander, sodass Spieler selbst wählen können.

### Microsoft-Login aktivieren (kostenlos über Azure)

1. Melde dich im **[Microsoft Azure Portal](https://portal.azure.com/)** an → **App registrations** → **New registration**.
2. Wähle *Personal Microsoft accounts* (oder *Multitenant + personal*).
3. Kopiere die **Application (client) ID**.
4. Füge sie in den **allgemeinen Einstellungen** deines Panels oder Plugins ein.

### Deinen Server vor gefälschten Launchern & Namensdiebstahl schützen

Aktiviere **[CentralCorp Auth-Guard](/de/features/auth-guard)**, um jeden Spieler zu blockieren, der nicht deinen offiziellen Launcher nutzt oder im Hybrid-Modus versucht, den Microsoft-Namen eines anderen Spielers zu übernehmen!

## 2. Globale Wartung, Wartung pro Instanz & Whitelist

- **Globale Wartung** (*Server & Config → Globale Wartung*): Sperrt den gesamten Launcher mit einer eigenen Nachricht.
- **Wartung pro Instanz** (*Instanzen → Wartung*): Sperrt nur eine bestimmte Instanz.
- **Whitelist** (*Instanzen → Whitelist*): Erlaubt nur bestimmten Spielern oder Rollen den Zugang (Reichweite **Instanz** oder **Global**).
- Sowohl im **Panel** als auch im **Plugin** kannst du direkt anhaken:
  - **Rollen** (Panel oder Azuriom),
  - **registrierte Microsoft-Spieler** (mit Suchfunktion),
  - **Azuriom-Nutzer**,
  - oder einen **Spielernamen / eine Rolle manuell** eintragen.

![Globale Wartung mit Auswahl der Microsoft-Spieler](/img/v2/de/panel-security.webp)

![Verwaltung der Microsoft-Spieler](/img/v2/de/panel-players.webp)

## 3. Erweiterte Panel-Sicherheit *(nur eigenständiges Panel)*

*(Im Azuriom-Plugin werden Teamkonten, Rollen, 2FA und Logs bereits direkt von Azuriom verwaltet.)*

### Rollen & Berechtigungen (RBAC)
Erstelle Konten für deine Moderatoren oder Entwickler und hake **genau** an, was sie sehen oder ändern dürfen (Instanzen, CurseForge, CDN, UI Studio, Spieler-Logs usw.). Der letzte Administrator kann nicht versehentlich gelöscht werden.

![RBAC-Rollen und Berechtigungen](/img/v2/de/panel-rbac.webp)

### Zwei-Faktor-Authentifizierung (2FA / TOTP)
Jedes Teammitglied kann **Google Authenticator** oder **Microsoft Authenticator** per QR-Code im eigenen Profil aktivieren (inklusive Wiederherstellungscodes). Ein Admin kann die **2FA** für bestimmte Konten auch **verpflichtend machen**.

### Admin-Audit-Logs
Jede wichtige Aktion wird protokolliert (wer, wann, was) — die IP-Adresse ist **standardmäßig ausgeblendet** (Button zum Einblenden) und es gibt eine **automatische Bereinigung** nach X Tagen.

![Audit-Logs des Panels](/img/v2/de/panel-audit-logs.webp)

## 4. Anonymisierte Spieler-Crash-Logs (`CC-XXXX-XXXX`)

Verfügbar im **Panel v2** und im **Azuriom-Plugin**:
- Unter **Einstellungen → Logs** im Launcher sieht der Spieler seine Logs, wobei **alle privaten Daten durch `***` ersetzt** wurden (Tokens, UUIDs, Namen, E-Mails, IPs, Windows-/Linux-/macOS-Pfade).
- Mit einem Klick auf **Logs senden** erscheint ein eindeutiger Code (z. B. `CC-8F3K-92M1`).
- Der Spieler schickt dir einfach diesen Code in einem Discord-Ticket und du findest den Bericht sofort unter **Spieler-Logs**!

![Anonymisierte Spieler-Logs](/img/v2/de/panel-player-logs.webp)
