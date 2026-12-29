---
title: "Шаг 1: Создать форк на GitHub"
description: Сделайте форк репозитория CentralCorp-Launcher в свой аккаунт GitHub для настройки и автоматической сборки.
---

# Шаг 1: GitHub и форк лаунчера

::: info 🎯 Цель
Создать личную копию лаунчера, чтобы изменить название, логотип, URL панели и запускать автоматическую сборку через GitHub Actions.
:::

## 1. Сделать форк репозитория лаунчера

1. Войдите на [GitHub](https://github.com/).
2. Откройте [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher).
3. Нажмите **Fork** в правом верхнем углу.
4. Выберите свой аккаунт или организацию и подтвердите кнопкой **Create fork**.

## 2. Клонировать форк на ПК

Через **GitHub Desktop**: `File` → `Clone Repository` → выберите ваш форк.

Или через командную строку:

```bash
git clone https://github.com/ВАШ-НИК/CentralCorp-Launcher.git
cd CentralCorp-Launcher
```

::: tip 💡 Обновляйтесь легко
Сохраняя связь с оригинальным репозиторием, вы сможете получать свежие обновления (исправления, совместимость с Minecraft, UI Studio) через кнопку **Sync fork** на GitHub.
:::

Перейдите к [Шагу 2: Настройка лаунчера](/ru/install/step2).
