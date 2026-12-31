---
title: "Paso 2: Configurar el Launcher (Tauri v2)"
description: Configura package.json, tauri.conf.json, Cargo.toml y la URL de tu panel o plugin Azuriom antes de compilar CentralCorp Launcher.
---

# Paso 2: Configuración del Launcher (Tauri v2)

::: info 🎯 Objetivo
Personalizar la identidad de tu launcher (nombre, versión, icono, repositorio GitHub) y conectarlo a tu panel autónomo o plugin Azuriom.
:::

## 1. Configurar `package.json`

Abre `package.json` en la raíz de tu fork:

```json
{
  "name": "mi-servidor-launcher",
  "productName": "Mi Servidor Launcher",
  "version": "1.0.0",
  "description": "Launcher oficial de Mi Servidor",
  "author": "Tu-Nombre, CentralCorp",
  "env": "panel",
  "settings": "https://panel.tusitio.com/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/TU-USUARIO/CentralCorp-Launcher.git"
  }
}
```

### Elegir `env`

- `"panel"`: si usas **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)**.
- `"azuriom"`: si usas **[el plugin de Azuriom](https://market.azuriom.com/resources/163)** (sin plugin API externo). `settings` debe apuntar entonces a la URL raíz de tu sitio Azuriom (ej. `https://tusitio.com/`).

::: danger ❌ Atribución obligatoria
Conserva `CentralCorp` en `author` y añade tu nombre al lado, de acuerdo con la licencia [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) del launcher. Gracias al [permiso adicional separado](https://github.com/CentralCorp/CentralCorp-Launcher/blob/master/ADDITIONAL-PERMISSIONS.md), puedes usarlo para un servidor Minecraft de acceso gratuito (incluso con tienda, rangos de pago, cosméticos o donaciones) y distribuir el launcher compilado gratis; vender, revender, alquilar u ofrecer el software o un fork como SaaS de pago sigue prohibido.
:::

## 2. Configurar `src-tauri/tauri.conf.json` y `src-tauri/Cargo.toml`

Mantén el número de versión sincronizado en los tres archivos:

- `package.json` → `"version": "1.0.0"`
- `src-tauri/Cargo.toml` → `version = "1.0.0"`
- `src-tauri/tauri.conf.json` → `"version": "1.0.0"`, `"productName": "Mi Servidor Launcher"`, `"identifier": "com.tusitio.launcher"` y `bundle.windows.wix.version: "1.0.0.0"`.

## 3. Reemplazar los iconos

Reemplaza los iconos de tu aplicación en `src-tauri/icons/` (`icon.ico`, `icon.icns`, `icon.png`, `32x32.png`, `128x128.png`).

## 4. Probar la interfaz en local *(opcional)*

```bash
npm install
```

Para una compilación/prueba local completa con Tauri, asegúrate de tener [Rust](https://rustup.rs/) instalado. Si no, ve directamente al [Paso 3: Desplegar el Panel o el Plugin](/es/install/step3) — GitHub Actions compilará los binarios por ti en el Paso 5.
