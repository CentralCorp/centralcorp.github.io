---
title: "CDN Cloudflare R2"
description: Aloja los archivos del juego en Cloudflare R2 (10 GB gratuitos simultáneos, tráfico saliente gratis) con sincronización diferencial y purga con barra de progreso.
---

# CDN Cloudflare R2

![Configuración CDN Cloudflare R2](/img/v2/panel-cdn.png)

- **Cuotas gratuitas** ([docs R2](https://developers.cloudflare.com/r2/)): **10 GB** almacenados simultáneamente (liberar archivos reduce el uso), **1M** operaciones Clase A/mes, **10M** operaciones Clase B/mes, **egress gratuito**.
- Configura tu bucket y token *Object Read & Write* en el **[Dashboard de Cloudflare](https://dash.cloudflare.com/)**, introduce Endpoint, Bucket, Region (`auto`), Access Key, Secret Key y Public URL en **CDN (R2)**, pulsa **Probar conexión**, **Sincronizar** y **Purgar huérfanos** (con barra de progreso en vivo).
