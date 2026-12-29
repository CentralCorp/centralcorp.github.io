---
title: "Schritt 1: GitHub-Fork erstellen"
description: Erstelle einen Fork des CentralCorp-Launcher-Repositorys auf deinem GitHub-Konto, um ihn anzupassen und automatisch zu kompilieren.
---

# Schritt 1: GitHub & Fork des Launchers

::: info 🎯 Ziel
Erstelle deine eigene Kopie des Launchers, um Name, Logo, Panel-URL anzupassen und den automatischen Build über GitHub Actions zu starten.
:::

## 1. Launcher-Repository forken

1. Melde dich bei [GitHub](https://github.com/) an.
2. Öffne [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher).
3. Klicke oben rechts auf **Fork**.
4. Wähle dein Konto oder deine Organisation und bestätige mit **Create fork**.

## 2. Fork auf deinen PC klonen

Mit **GitHub Desktop**: `File` → `Clone Repository` → wähle deinen Fork.

Oder über die Kommandozeile:

```bash
git clone https://github.com/DEIN-NAME/CentralCorp-Launcher.git
cd CentralCorp-Launcher
```

::: tip 💡 Einfach aktuell bleiben
Wenn du die Verknüpfung zum Original-Fork behältst, kannst du neue Updates (Fehlerbehebungen, Minecraft-Kompatibilität, UI Studio) bequem über **Sync fork** auf GitHub einspielen.
:::

Weiter zu [Schritt 2: Launcher konfigurieren](/de/install/step2).
