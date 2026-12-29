---
title: "CurseForge: Mods und Modpacks mit wenigen Klicks installieren"
description: Einsteiger-Guide für den kostenlosen CurseForge-API-Key, die Installation von Mods oder großen Modpacks und 1-Klick-Updates.
---

# CurseForge-Manager (Mods & Modpacks)

Der integrierte **CurseForge-Manager** (*Launcher & Inhalte → CurseForge*) funktioniert im **Panel v2** und im **Azuriom-Plugin** exakt gleich.

![CentralCorp CurseForge-Manager](/img/v2/de/panel-curseforge.webp)

## 1. Kostenlosen API-Key holen (2 Minuten)

1. Öffne die **[CurseForge Developer Console](https://console.curseforge.com/)**.
2. Erstelle ein kostenloses Entwicklerkonto.
3. Klicke auf **API Keys** und erstelle einen neuen Schlüssel (er beginnt immer mit **`$2a$10$`**).
4. Kopiere den Schlüssel **vollständig** (ohne Leerzeichen davor oder dahinter) und füge ihn unter **CurseForge → API-Key** ein.

::: warning Fehler HTTP 403?
Prüfe, ob der Schlüssel wirklich mit `$2a$10$` beginnt und sich kein verstecktes Leerzeichen am Ende eingeschlichen hat.
:::

## 2. Einen Mod installieren (inkl. Versionsauswahl)

1. Wähle oben auf der Seite deine aktive Instanz aus.
2. Suche nach einem Mod (z. B. *JEI*, *JourneyMap*, *Sodium*).
3. Es werden nur Versionen angezeigt, die mit deinem Minecraft und deinem Loader **kompatibel** sind.
4. Klicke auf **Installieren**, um die neueste Version zu laden, oder öffne die Versionsliste, um eine bestimmte Version auszuwählen!

## 3. Ein komplettes Modpack installieren (auch 400+ Mods)

Große Modpacks werden **in kleinen Paketen (Batches)** installiert, damit dein Webhosting niemals überlastet wird. Am Ende zeigt dir eine übersichtliche Zusammenfassung:
- **Installiert**: heruntergeladene und spielbereite Mods.
- **Übersprungen (kein .jar)**: Nicht-Mod-Dateien oder zusätzliche Ressourcen aus dem Pack.
- **Fehlgeschlagen**: Mods, deren externer Download vom Autor gesperrt wurde (diese kannst du manuell im Dateimanager hochladen).

## 4. 1-Klick-Updates & externe Mods

- Manuell hochgeladene `.jar`-Dateien bleiben von CurseForge-Mods getrennt.
- Klicke auf **Abgleichen** (Murmur2-Hash), um vorhandene Mods automatisch zu erkennen und **1-Klick-Updates** zu aktivieren.
