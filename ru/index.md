---
layout: home
title: CentralCorp — Minecraft-лаунчер на Tauri v2, веб-панель и плагин Azuriom
titleTemplate: false
description: Создавайте, настраивайте и управляйте своим мульти-инстансным Minecraft-лаунчером на Tauri v2 + Rust с авторизацией Azuriom/Microsoft/Гибрид, Auth-Guard, UI Studio, CurseForge и CDN Cloudflare R2.

hero:
  name: CentralCorp
  text: Ваш лаунчер. Ваша панель. Ваша безопасность.
  tagline: Полноценная и простая в освоении экосистема Minecraft, которой можно управлять через бесплатную веб-панель на вашем хостинге или напрямую через плагин Azuriom.
  actions:
    - theme: brand
      text: Начать установку
      link: /ru/install/prerequis
    - theme: alt
      text: Посмотреть лаунчер
      link: /ru/preview
    - theme: alt
      text: Панель vs Плагин
      link: /ru/minecraft-launcher-panel

features:
  - title: Быстрый лаунчер (Tauri v2 + Rust)
    details: Мульти-инстансы, Vanilla, Forge, Fabric, LegacyFabric (≤ 1.13.2), NeoForge и Quilt, автоматическая Java и автообновления для Windows, Linux и macOS.
    link: /ru/preview
    linkText: Посмотреть обзор
  - title: UI Studio (без кода)
    details: Меняйте каждый экран, кнопку, иконку, цвет, шрифт и язык мышкой, как в Canva, с точным предпросмотром 1:1.
    link: /ru/features/ui-studio
    linkText: Узнать об UI Studio
  - title: Auth-Guard (защита от обхода)
    details: Защитите сервер от поддельных лаунчеров и кражи ников с помощью одноразовых криптографических билетов между панелью, лаунчером и вашим сервером Minecraft.
    link: /ru/features/auth-guard
    linkText: Настроить Auth-Guard
  - title: CurseForge и CDN Cloudflare R2
    details: Устанавливайте моды и модпаки в пару кликов и бесплатно храните файлы до 10 ГБ на R2, чтобы не нагружать канал вашего хостинга.
    link: /ru/features/cdn-r2
    linkText: Настроить R2 и CurseForge
---

## Экосистема CentralCorp за один взгляд

CentralCorp объединяет **6 простых модулей**, которые работают вместе и дают вам готовый Minecraft-лаунчер «под ключ»:

<div class="ecosystem-grid">
  <a class="ecosystem-card" href="/ru/preview">
    <img src="/img/v2/ru/launcher-home.webp" alt="Главный экран CentralCorp Launcher">
    <span><strong>CentralCorp Launcher</strong><small>Лёгкое приложение для Windows, Linux и macOS (x64 &amp; ARM64), настраиваемое на 100 %.</small></span>
  </a>
  <a class="ecosystem-card" href="/ru/minecraft-launcher-panel">
    <img src="/img/v2/ru/panel-dashboard.webp" alt="Главная страница CentralCorp Panel v2">
    <span><strong>Панель v2 и плагин Azuriom</strong><small>Встроенный файловый менеджер, инстансы, загрузчики, вайтлист, техработы, CurseForge, R2 и логи.</small></span>
  </a>
  <a class="ecosystem-card" href="/ru/features/ui-studio">
    <img src="/img/v2/ru/panel-ui-studio.webp" alt="UI Studio CentralCorp">
    <span><strong>UI Studio 1:1</strong><small>Визуальный редактор в стиле Canva с живым предпросмотром, 5 языками и экспортом/импортом тем.</small></span>
  </a>
  <a class="ecosystem-card" href="/ru/features/auth-guard">
    <img src="/img/v2/ru/panel-auth-guard.webp" alt="CentralCorp Auth-Guard">
    <span><strong>CentralCorp Auth-Guard</strong><small>Защита сервера для Fabric, NeoForge, Forge (от 1.7.10 до 1.21.8), Velocity, Paper и BungeeCord.</small></span>
  </a>
</div>

## Два способа установить админ-панель

| Функция | Отдельная панель (`centralpanel-v2`) | Плагин Azuriom (`centralcorp-panel-plugin`) |
|---|---|---|
| Отдельный хостинг | Да (PHP 8.2+) | Нет (прямо внутри вашего сайта Azuriom 1.1+) |
| Нужен ли плагин **API-Extender**? | **Да** *(только для режимов Azuriom / Гибрид)* | **Нет** (работает напрямую) |
| Нужен ли внешний плагин **FileManager**? | **Нет** (встроен!) | **Нет** (встроен!) |
| **Skin API** (+ **Skin3D Viewer** по желанию) | Рекомендуется *(если Azuriom / Гибрид)* | Рекомендуется *(если Azuriom / Гибрид)* |
| Мульти-инстансы, загрузчики, моды, CurseForge, R2 | ✅ Одинаково | ✅ Одинаково |
| UI Studio 1:1, вайтлист и техработы (включая игроков Microsoft) | ✅ Одинаково | ✅ Одинаково |
| **Auth-Guard** (режим `Strict` по умолчанию) | ✅ Одинаково | ✅ Одинаково |
| RBAC, 2FA TOTP, журнал аудита и новости | ✅ Встроено в панель | Управляется средствами Azuriom |

[Смотреть подробное сравнение и рекомендуемые плагины Azuriom](/ru/minecraft-launcher-panel).

## Пошаговый путь для новичков

1. [Требования и зависимости Azuriom](/ru/install/prerequis) — что нужно подготовить перед началом.
2. [Шаг 1: Создать аккаунт GitHub и свою копию (fork)](/ru/install/step1).
3. [Шаг 2: Настроить название и логотип лаунчера](/ru/install/step2).
4. [Шаг 3: Установить панель или плагин Azuriom](/ru/install/step3).
5. [Шаг 4: Настроить сервер, моды, вайтлист и техработы](/ru/install/step4).
6. [Шаг 5: Запустить автоматическую сборку](/ru/install/step5).

## Подробные руководства по функциям

- [UI Studio (настройка интерфейса без кода)](/ru/features/ui-studio)
- [CurseForge (моды и модпаки в 1 клик)](/ru/features/curseforge)
- [CDN Cloudflare R2 (быстрая и бесплатная загрузка)](/ru/features/cdn-r2)
- [Авторизация, роли, 2FA, техработы и обезличенные логи](/ru/features/auth-and-security)
- [Auth-Guard (защита от поддельных лаунчеров и кражи ников)](/ru/features/auth-guard)
- [Discord Rich Presence (статус игроков в Discord)](/ru/features/discord-rpc)

## Официальные ресурсы

- **Лаунчер**: [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher)
- **Отдельная панель**: [CentralCorp/centralpanel-v2](https://github.com/CentralCorp/centralpanel-v2)
- **Плагин Azuriom** *(приватный, 3,99€)*: [Azuriom Market](https://market.azuriom.com/resources/163)
- **Auth-Guard (моды и серверные плагины)**: [CentralCorp/centralcorp-auth-guard](https://github.com/CentralCorp/centralcorp-auth-guard)
- **Автоматический установщик**: [Релизы Installer](https://github.com/CentralCorp/Installer/releases/latest)
- **Ядро на Rust**: [CentralCorp/minecraft-rust-core](https://github.com/CentralCorp/minecraft-rust-core)
- **Поддержка в Discord**: [Присоединиться к Discord CentralCorp](https://discord.gg/VCmNXHvf77)
