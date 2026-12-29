---
title: "Cloudflare R2 CDN: dein Webhosting entlasten"
description: Einfacher Schritt-für-Schritt-Guide, um deine Mods und Dateien kostenlos bis zu 10 GB auf Cloudflare R2 zu hosten.
---

# Cloudflare R2 CDN (einfach erklärt)

Wenn 50 Spieler gleichzeitig ein 500-MB-Modpack von einem kleinen Webhosting herunterladen, ist dein Traffic-Limit schnell aufgebraucht. **[Cloudflare R2](https://developers.cloudflare.com/r2/)** löst dieses Problem **kostenlos**: Deine Spieler laden mit voller Geschwindigkeit über das weltweite Netzwerk von Cloudflare!

![Cloudflare R2 CDN Konfiguration](/img/v2/de/panel-cdn.webp)

## 1. Was bei Cloudflare R2 kostenlos ist

- **Speicherplatz**: **10 GB** gleichzeitig gespeichert (wenn du Dateien löschst, wird der Platz sofort wieder frei).
- **Schreibvorgänge (Klasse A)**: **1 Million / Monat** (mehr als genug für Hunderte Synchronisationen).
- **Lesevorgänge (Klasse B)**: **10 Millionen / Monat**.
- **Ausgehender Traffic (Downloads der Spieler)**: **0 € (unbegrenzt)**.

## 2. R2 in 5 einfachen Schritten einrichten

1. Erstelle ein Konto bei **[Cloudflare](https://dash.cloudflare.com/)** → Menü **R2 Object Storage**.
2. Klicke auf **Create Bucket** und vergib einen einfachen Namen (z. B. `centralcorp-files`).
3. Aktiviere im Tab **Settings** des Buckets den öffentlichen Zugriff über eine **eigene Domain** (z. B. `https://cdn.deineseite.de`, empfohlen) oder die `r2.dev`-URL.
4. Gehe zurück zur R2-Übersicht → **Manage R2 API Tokens** → **Create API Token** mit der Berechtigung **Object Read & Write** für deinen Bucket.
5. Trage die Zugangsdaten unter **CDN (R2)** in deinem Panel oder Plugin ein:
   - **Endpoint S3**: `https://<DEINE_ID>.r2.cloudflarestorage.com`
   - **Access Key ID**
   - **Secret Access Key**
   - **Region**: `auto` belassen
   - **Public URL**: `https://cdn.deineseite.de` (ohne `/` am Ende)

## 3. Dateien hochladen und aufräumen

- **Verbindung testen**: Prüft sofort, ob deine Schlüssel funktionieren.
- **Synchronisieren**: Lädt **nur neue oder geänderte Dateien** parallel hoch (sehr schnell!).
- **Verwaiste Dateien bereinigen**: Löscht alte Dateien, die in deiner Instanz nicht mehr existieren, mit **Live-Fortschrittsbalken**.
- **Fallback auf Ursprungsserver**: Lass diese Option **deaktiviert**, wenn 100 % der Downloads über R2 laufen sollen, ohne dein Webhosting zu berühren.
