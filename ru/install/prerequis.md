---
title: Требования и зависимости Azuriom
description: Простой список инструментов, хостинга и плагинов Azuriom (API-Extender, Skin API, Skin3D Viewer), нужных для установки CentralCorp.
---

# Требования (простыми словами)

Перед началом вот точный список всего, что понадобится подготовить. **Не пугайтесь**: чтобы всё установить, уметь программировать не нужно!

## 1. Для подготовки лаунчера (на вашем ПК)

| Инструмент | Зачем он нужен? | Ссылка |
|---|---|---|
| **Аккаунт GitHub** | Хранит ваш проект и **автоматически собирает лаунчер** (бесплатно) | [Создать аккаунт GitHub](https://github.com/) |
| **Git** *(или GitHub Desktop)* | Помогает скачивать и отправлять ваши изменения | [Git](https://git-scm.com/downloads) / [GitHub Desktop](https://desktop.github.com/) |
| **Visual Studio Code** | Простой редактор, чтобы поправить 2–3 текстовых файла (название, логотип, URL) | [Скачать VS Code](https://code.visualstudio.com/) |
| **Node.js (20/22 LTS)** *(по желанию)* | Нужен только если вы хотите запускать тест лаунчера у себя на ПК | [Скачать Node.js](https://nodejs.org/) |
| **Rust** *(по желанию)* | Не нужен, если лаунчер за вас собирает GitHub | [Установить Rust](https://rustup.rs/) |

## 2. Для отдельной панели (`centralpanel-v2`)

- Веб-хостинг с **PHP 8.2+** (обычные расширения автоматически проверяет установщик).
- **База данных MySQL / MariaDB** (её даёт ваш хостер).
- **Домен или поддомен с HTTPS** (например, `https://panel.vashsite.ru`).
- Доступ по **FTP/SFTP** (например, FileZilla) или файловый менеджер в панели хостинга.

::: info Внешний плагин FileManager больше не нужен!
Файловый менеджер теперь **сразу встроен** и в Панель v2, и в плагин Azuriom.
:::

## 3. Обязательные и рекомендуемые плагины Azuriom

### Если вы используете **отдельную панель** с входом через **Azuriom** или **Гибрид**:

| Плагин Azuriom | Статус | Зачем нужен | Ссылка |
|---|---|---|---|
| **API-Extender** | **Обязателен** | Позволяет отдельной панели получать список ваших игроков и ролей из Azuriom | [Скачать API-Extender](https://market.azuriom.com/resources/167) |
| **Skin API** | **Рекомендуется** | Позволяет игрокам управлять скинами и плащами и видеть их | [Скачать Skin API](https://market.azuriom.com/resources/18) |
| **Skin3D Viewer** | **По желанию** | Показывает скины в анимированном 3D (работает со Skin API) | [Скачать Skin3D Viewer](https://market.azuriom.com/resources/148) |

### Если вы используете **плагин Azuriom** (`centralcorp-panel-plugin`):

- Работающий сайт **Azuriom 1.1+** на **HTTPS**.
- **API-Extender НЕ нужен** (плагин уже работает внутри Azuriom напрямую).
- **`filemanager` НЕ нужен** (файловый менеджер уже встроен!).
- **Skin API** ([ссылка](https://market.azuriom.com/resources/18)) + **Skin3D Viewer** ([ссылка](https://market.azuriom.com/resources/148)) рекомендуются, если вы используете режим **Azuriom** или **Гибрид**.

## 4. Бесплатные дополнительные сервисы (по желанию)

- [Discord Developer Portal](https://discord.com/developers/applications) — чтобы игра отображалась в статусе Discord у игроков (RPC).
- [CurseForge Developer Console](https://console.curseforge.com/) — чтобы ставить моды и модпаки в 1 клик.
- [Cloudflare Dashboard (R2)](https://dash.cloudflare.com/) — чтобы бесплатно хранить файлы до 10 ГБ и не тратить трафик вашего хостинга.
- [Портал Azure / Entra ID](https://portal.azure.com/) — только если вы включаете вход через **Microsoft** или **Гибрид**.

Переходите к [Шагу 1: GitHub и Fork](/ru/install/step1).
