---
title: "Paso 3: Instalar el Panel o el Plugin de Azuriom"
description: Tutorial paso a paso para instalar CentralCorp Panel v2 mediante el Installer automático o el plugin de Azuriom, además de la instalación de API-Extender, Skin API y Skin3D Viewer.
---

# Paso 3: Instalar el Panel o el Plugin de Azuriom

Elige **SOLO UNA** de las dos opciones siguientes:
- **Opción A**: el **Panel independiente** (alojado aparte, gratuito).
- **Opción B**: el **Plugin de Azuriom** (directamente en tu sitio Azuriom, 3,99€).

---

## Opción A: Instalar el Panel independiente (`centralpanel-v2`)

1. Descarga `installer.zip` desde la última release de **[CentralCorp/Installer](https://github.com/CentralCorp/Installer/releases/latest)**.
2. Sube y descomprime `installer.zip` en la carpeta web de tu **subdominio dedicado** (ej. `https://panel.tusitio.com`).
3. Abre `https://panel.tusitio.com` en tu navegador.
4. Elige tu idioma arriba a la derecha (Français, English, **Español**, Deutsch, Русский).
5. El instalador comprueba automáticamente PHP 8.2+ y descarga la última versión del panel.

![CentralCorp Installer comprobando el alojamiento](/img/v2/es/installer.webp)

6. Elige **SQLite** *(listo al instante)* o **MySQL / MariaDB** *(no es obligatorio, recomendado para instalaciones duraderas)*.
7. Crea tu **primera cuenta de Administrador** (tiene todos los permisos por defecto).

![Creación de la cuenta de administrador](/img/v2/es/admincr.webp)

::: danger ¡Recuerda la seguridad!
Una vez conectado, abre tu perfil arriba a la derecha y activa **el 2FA (Google Authenticator o Microsoft Authenticator)**.
:::

### Instalar los plugins de Azuriom necesarios (si usas modo Azuriom o Híbrido)

Si tus jugadores inician sesión con su cuenta de **Azuriom** en el Panel independiente, instala estos plugins **en tu sitio Azuriom**:

1. Ve a **Admin → Plugins** en tu sitio Azuriom.
2. Busca e instala:
   - **[API-Extender](https://market.azuriom.com/resources/167)** *(obligatorio para el modo Azuriom / Híbrido en el Panel independiente)* — genera una clave API en los ajustes de API-Extender y luego pega la URL de tu sitio Azuriom y esa clave en **Sistema → Configuración** en el Panel de CentralCorp.
   - **[Skin API](https://market.azuriom.com/resources/18)** *(recomendado para mostrar/cambiar skins y capas)*.
   - **[Skin3D Viewer](https://market.azuriom.com/resources/148)** *(opcional, para el renderizado 3D de skins)*.
3. Actívalos en **Admin → Plugins**.

*(¡Si solo usas el modo **Microsoft**, no necesitas ninguno de estos plugins de Azuriom!)*

---

## Opción B: Instalar el Plugin de Azuriom (`centralcorp-panel-plugin`)

1. Compra y descarga el plugin (privado, **3,99€**) únicamente en el **[Azuriom Market](https://market.azuriom.com/resources/163)**.
2. Instálalo directamente desde **Admin → Plugins** en Azuriom con tu clave de sitio de Azuriom.
3. Haz clic en **Activar**.
4. **¡Eso es todo!**
   - ❌ **No hace falta** `API-Extender` (el plugin ya está dentro de Azuriom).
   - ❌ **No hace falta** un plugin externo `filemanager` (¡el gestor de archivos moderno ya está **integrado**!).
5. *(Recomendado si usas cuentas Azuriom / Híbridas)*: instala y activa **[Skin API](https://market.azuriom.com/resources/18)** y opcionalmente **[Skin3D Viewer](https://market.azuriom.com/resources/148)** desde **Admin → Plugins**.

---

Pasa al [Paso 4: Configurar tu servidor y tus instancias](/es/install/step4).
