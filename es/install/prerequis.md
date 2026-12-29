---
title: Requisitos y dependencias de Azuriom
description: Lista sencilla de herramientas, alojamientos y plugins de Azuriom (API-Extender, Skin API, Skin3D Viewer) necesarios para instalar CentralCorp.
---

# Requisitos (explicados de forma sencilla)

Antes de empezar, esto es exactamente lo que necesitas preparar. **¡No te preocupes!**: ¡no hace falta saber programar para instalarlo todo!

## 1. Para preparar tu Launcher (en tu PC)

| Herramienta | ¿Para qué sirve? | Enlace |
|---|---|---|
| **Cuenta de GitHub** | Guarda tu proyecto y **compila el launcher automáticamente** (gratis) | [Crear una cuenta en GitHub](https://github.com/) |
| **Git** *(o GitHub Desktop)* | Permite descargar y subir tus cambios | [Git](https://git-scm.com/downloads) / [GitHub Desktop](https://desktop.github.com/) |
| **Visual Studio Code** | Editor sencillo para cambiar 2 o 3 archivos de texto (nombre, logo, URL) | [Descargar VS Code](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** *(opcional)* | Solo útil si pruebas el launcher de forma local | [Descargar Node.js](https://nodejs.org/) |
| **Rust** *(opcional)* | No hace falta si dejas que GitHub compile tu launcher | [Instalar Rust](https://rustup.rs/) |

## 2. Para el Panel independiente (`centralpanel-v2`)

- Un alojamiento web con **PHP 8.2+** (el Installer comprueba automáticamente las extensiones estándar).
- Una **base de datos SQLite** *(funciona al instante, sin configuración)* **o MySQL / MariaDB** *(no es obligatorio, pero sí recomendable para instalaciones duraderas)*.
- Un **dominio o subdominio con HTTPS** (ej. `https://panel.tusitio.com`).
- Acceso **FTP/SFTP** (ej. FileZilla) o el gestor de archivos de tu proveedor de hosting.

::: info ¡Ya no hace falta un plugin FileManager externo!
El gestor de archivos ahora está **integrado directamente** tanto en Panel v2 como en el Plugin de Azuriom.
:::

## 3. Plugins de Azuriom requeridos / recomendados

### Si usas el **Panel independiente** con autenticación **Azuriom** o **Híbrida**:

| Plugin Azuriom | Estado | Función | Enlace |
|---|---|---|---|
| **API-Extender** | **Obligatorio** | Permite al Panel independiente obtener la lista de tus jugadores y roles de Azuriom | [Descargar API-Extender](https://market.azuriom.com/resources/167) |
| **Skin API** | **Recomendado** | Permite a los jugadores gestionar y mostrar su skin/capa | [Descargar Skin API](https://market.azuriom.com/resources/18) |
| **Skin3D Viewer** | **Opcional** | Muestra los skins en 3D animado (compatible con Skin API) | [Descargar Skin3D Viewer](https://market.azuriom.com/resources/148) |

### Si usas el **Plugin de Azuriom** (`centralcorp-panel-plugin`):

- Un sitio **Azuriom 1.1+** funcionando con **HTTPS**.
- **API-Extender NO es necesario** (el plugin ya se comunica directamente con Azuriom).
- **`filemanager` NO es necesario** (¡el gestor de archivos está integrado!).
- **Skin API** ([enlace](https://market.azuriom.com/resources/18)) + **Skin3D Viewer** ([enlace](https://market.azuriom.com/resources/148)) son recomendables si usas el modo **Azuriom** o **Híbrido**.

## 4. Servicios gratuitos opcionales (según tus necesidades)

- [Discord Developer Portal](https://discord.com/developers/applications) — para mostrar el juego en el estado de Discord de los jugadores (RPC).
- [CurseForge Developer Console](https://console.curseforge.com/) — para instalar mods y modpacks en 1 clic.
- [Cloudflare Dashboard (R2)](https://dash.cloudflare.com/) — para alojar tus archivos gratis hasta 10 GB sin gastar el ancho de banda de tu hosting.
- [Portal Azure / Entra ID](https://portal.azure.com/) — solo si activas el inicio de sesión **Microsoft** o **Híbrido**.

Pasa al [Paso 1: GitHub y Fork](/es/install/step1).
