---
title: "CDN Cloudflare R2: deja de saturar tu alojamiento web"
description: Guía sencilla paso a paso para alojar tus mods y archivos gratis hasta 10 GB en Cloudflare R2.
---

# CDN Cloudflare R2 (explicado de forma sencilla)

Cuando 50 jugadores descargan un modpack de 500 MB desde un hosting web pequeño, tu ancho de banda se agota muy rápido. **[Cloudflare R2](https://developers.cloudflare.com/r2/)** resuelve este problema **gratis**: ¡tus jugadores descargan a máxima velocidad desde la red mundial de Cloudflare!

![Configuración CDN Cloudflare R2](/img/v2/es/panel-cdn.webp)

## 1. Qué incluye el plan gratuito de Cloudflare R2

- **Almacenamiento**: **10 GB** almacenados al mismo tiempo (si borras archivos, el espacio se libera inmediatamente).
- **Escrituras (Clase A)**: **1 millón / mes** (de sobra para cientos de sincronizaciones).
- **Lecturas (Clase B)**: **10 millones / mes**.
- **Ancho de banda saliente (descargas de jugadores)**: **0 € (ilimitado)**.

## 2. Configurar R2 en 5 sencillos pasos

1. Crea una cuenta en **[Cloudflare](https://dash.cloudflare.com/)** → menú **R2 Object Storage**.
2. Haz clic en **Create Bucket** y dale un nombre sencillo (ej. `centralcorp-files`).
3. En la pestaña **Settings** del bucket, activa el acceso público mediante un **dominio personalizado** (ej. `https://cdn.tusitio.com`, recomendado) o la URL `r2.dev`.
4. Vuelve a la página R2 → **Manage R2 API Tokens** → **Create API Token** con el permiso **Object Read & Write** en tu bucket.
5. Copia estos datos en **CDN (R2)** en tu panel o plugin:
   - **Endpoint S3**: `https://<TU_ID>.r2.cloudflarestorage.com`
   - **Access Key ID**
   - **Secret Access Key**
   - **Region**: déjalo en `auto`
   - **Public URL**: `https://cdn.tusitio.com` (sin `/` al final)

## 3. Subir y limpiar tus archivos

- **Probar conexión**: comprueba al instante que tus claves funcionan.
- **Sincronizar**: sube **únicamente los archivos nuevos o modificados**, en paralelo (¡muy rápido!).
- **Purgar huérfanos**: borra los archivos antiguos que ya no existen en tu instancia, con una **barra de progreso en vivo**.
- **Fallback al origen**: déjalo **desactivado** si quieres que el 100 % de las descargas pasen por R2 sin tocar nunca tu alojamiento.
