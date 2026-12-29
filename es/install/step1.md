---
title: "Paso 1: Crear el fork en GitHub"
description: Haz un fork del repositorio CentralCorp-Launcher en tu cuenta de GitHub para personalizarlo y compilarlo automáticamente.
---

# Paso 1: GitHub y Fork del Launcher

::: info 🎯 Objetivo
Crear tu copia personal del launcher para cambiar su identidad, la URL del panel y lanzar la compilación automática mediante GitHub Actions.
:::

## 1. Hacer fork del repositorio Launcher

1. Inicia sesión en [GitHub](https://github.com/).
2. Abre [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher).
3. Haz clic en **Fork** en la esquina superior derecha.
4. Elige tu cuenta u organización y confirma con **Create fork**.

## 2. Clonar el fork en tu PC

Con **GitHub Desktop**: `File` → `Clone Repository` → selecciona tu fork.

O desde la línea de comandos:

```bash
git clone https://github.com/TU-USUARIO/CentralCorp-Launcher.git
cd CentralCorp-Launcher
```

::: tip 💡 Actualiza fácilmente
Al mantener el enlace con el fork original, podrás obtener las nuevas actualizaciones (correcciones, compatibilidad con Minecraft, UI Studio) desde **Sync fork** en GitHub.
:::

Pasa al [Paso 2: Configuración del Launcher](/es/install/step2).
