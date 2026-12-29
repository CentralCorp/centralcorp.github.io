---
title: "Discord Rich Presence (RPC)"
description: Einfacher Guide, um deinen Server und die gespielte Instanz im Discord-Status deiner Spieler anzuzeigen.
---

# Discord Rich Presence (RPC)

Zeige automatisch **„Spielt MeinServer — Survival Modded“** im Discord-Profil deiner Spieler an — mit deinem Logo und anklickbaren Buttons!

![Discord Rich Presence Konfiguration](/img/v2/de/panel-rpc.webp)

## 1. Deine Discord-Anwendung erstellen (kostenlos)

1. Öffne das **[Discord Developer Portal](https://discord.com/developers/applications)**.
2. Klicke auf **New Application** und gib den Namen deines Servers ein.
3. Kopiere unter **General Information** die **Application ID** (eine lange Zahlenfolge).
4. Gehe zu **Rich Presence → Art Assets** und lade deine Bilder hoch (z. B. `logo`, `survival`). Notiere dir den **exakten Namen** jedes Bildes.

## 2. In CentralCorp einrichten (Panel oder Plugin)

1. Öffne **Server & Config → Discord RPC** *(Panel)* oder **Konfiguration → Discord RPC** *(Plugin)*.
2. Aktiviere RPC und füge die **Application ID** ein.
3. Schreibe deine Texte (`Details`, `Status`). Tipp: Nutze **`{instance}`**, um automatisch den Namen des gestarteten Servers anzuzeigen!
4. Trage den **exakten Namen** deiner Bilder (großes und kleines Bild) sowie deine Buttons ein (z. B. *Discord beitreten*, *Website*).
5. Klicke auf **Speichern**.

::: tip Das Bild erscheint noch nicht?
Discord braucht manchmal 5 bis 10 Minuten, um ein neu hochgeladenes Bild aus *Art Assets* anzuzeigen.
:::
