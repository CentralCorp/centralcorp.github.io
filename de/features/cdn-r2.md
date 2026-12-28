---
title: "Cloudflare R2 CDN"
description: Hoste Spieldateien auf Cloudflare R2 (10 GB kostenlos, kein Egress) mit differentieller Synchronisation und Fortschrittsbalken.
---

# Cloudflare R2 CDN

![Cloudflare R2 CDN](/img/v2/panel-cdn.png)

- **Kostenlose Kontingente** ([R2-Doku](https://developers.cloudflare.com/r2/)): **10 GB** gleichzeitig belegter Speicher, **1 Mio.** Klasse-A-Operationen/Monat, **10 Mio.** Klasse-B-Operationen/Monat, **kostenloser Egress**.
- Richte Bucket und Token (*Object Read & Write*) im **[Cloudflare Dashboard](https://dash.cloudflare.com/)** ein, trage Endpoint, Bucket, Region (`auto`), Access Key, Secret Key und Public URL unter **CDN (R2)** ein und nutze **Synchronisieren** & **Verwaiste Dateien bereinigen** (mit Live-Fortschrittsbalken).
