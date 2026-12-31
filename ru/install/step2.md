---
title: "Шаг 2: Настройка лаунчера (Tauri v2)"
description: Настройте package.json, tauri.conf.json, Cargo.toml и URL вашей панели или плагина Azuriom перед сборкой CentralCorp Launcher.
---

# Шаг 2: Настройка лаунчера (Tauri v2)

::: info 🎯 Цель
Настроить данные вашего лаунчера (название, версию, иконку, репозиторий GitHub) и подключить его к отдельной панели или плагину Azuriom.
:::

## 1. Настроить `package.json`

Откройте `package.json` в корне вашего форка:

```json
{
  "name": "moy-server-launcher",
  "productName": "Moy Server Launcher",
  "version": "1.0.0",
  "description": "Официальный лаунчер для Moy Server",
  "author": "Ваш-Ник, CentralCorp",
  "env": "panel",
  "settings": "https://panel.vashsite.ru/",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/ВАШ-НИК/CentralCorp-Launcher.git"
  }
}
```

### Выбор `env`

- `"panel"`: если вы используете **[CentralCorp Panel v2](https://github.com/CentralCorp/centralpanel-v2)**.
- `"azuriom"`: если вы используете **[плагин Azuriom](https://market.azuriom.com/resources/163)** (без внешнего API-плагина). Тогда `settings` должен указывать на корневой URL вашего сайта Azuriom (напр. `https://vashsite.ru/`).

::: danger ❌ Обязательное указание авторов
Сохраняйте `CentralCorp` в поле `author` и добавляйте своё имя рядом согласно лицензии [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). Благодаря отдельному [дополнительному разрешению](https://github.com/CentralCorp/CentralCorp-Launcher/blob/master/ADDITIONAL-PERMISSIONS.md) вы можете использовать ПО для бесплатного доступа к Minecraft-серверу (даже с магазином, платными рангами, косметикой или донатами) и бесплатно распространять скомпилированный лаунчер; продажа, перепродажа, аренда или предложение ПО или форка как платного SaaS остаются запрещены.
:::

## 2. Настроить `src-tauri/tauri.conf.json` и `src-tauri/Cargo.toml`

Держите номер версии одинаковым во всех трёх файлах:

- `package.json` → `"version": "1.0.0"`
- `src-tauri/Cargo.toml` → `version = "1.0.0"`
- `src-tauri/tauri.conf.json` → `"version": "1.0.0"`, `"productName": "Moy Server Launcher"`, `"identifier": "ru.vashsite.launcher"` и `bundle.windows.wix.version: "1.0.0.0"`.

## 3. Заменить иконки

Замените иконки приложения в папке `src-tauri/icons/` (`icon.ico`, `icon.icns`, `icon.png`, `32x32.png`, `128x128.png`).

## 4. Протестировать интерфейс локально *(необязательно)*

```bash
npm install
```

Для полной локальной сборки Tauri требуется установленный [Rust](https://rustup.rs/). В противном случае сразу переходите к [Шагу 3: Установка панели или плагина](/ru/install/step3) — GitHub Actions сам соберёт готовые файлы на Шаге 5!
