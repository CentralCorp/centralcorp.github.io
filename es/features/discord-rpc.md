---
title: "Discord Rich Presence (RPC)"
description: Guía sencilla para mostrar tu servidor y la instancia en juego en el estado de Discord de tus jugadores.
---

# Discord Rich Presence (RPC)

¡Muestra automáticamente **«Jugando a MiServidor — Survival Modded»** en el perfil de Discord de tus jugadores, con tu logo y botones clicables!

![Configuración Discord Rich Presence](/img/v2/es/panel-rpc.webp)

## 1. Crear tu aplicación de Discord (gratis)

1. Ve al **[Discord Developer Portal](https://discord.com/developers/applications)**.
2. Haz clic en **New Application** y escribe el nombre de tu servidor.
3. En **General Information**, copia el **Application ID** (una larga serie de números).
4. Ve a **Rich Presence → Art Assets** y sube tus imágenes (ej. `logo`, `survival`). Apunta bien el **nombre exacto** de cada imagen.

## 2. Configurarlo en CentralCorp (Panel o Plugin)

1. Abre **Servidor y Config → Discord RPC** *(panel)* o **Configuración → Discord RPC** *(plugin)*.
2. Activa el RPC y pega el **Application ID**.
3. Escribe tus textos (`Detalles`, `Estado`). Consejo: ¡escribe **`{instance}`** para mostrar automáticamente el nombre del servidor que ha abierto el jugador!
4. Indica el **nombre exacto** de tus imágenes (grande y pequeña) y tus botones (ej. *Unirse al Discord*, *Sitio web*).
5. Haz clic en **Guardar**.

::: tip ¿La imagen todavía no aparece?
A veces Discord tarda entre 5 y 10 minutos en mostrar una imagen recién subida a *Art Assets*.
:::
