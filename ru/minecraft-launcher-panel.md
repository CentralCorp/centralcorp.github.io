---
title: "Автономная панель vs Плагин Azuriom"
description: Сравнение CentralCorp Panel v2 и нативного плагина Azuriom v2.1.
---

# Автономная панель и плагин Azuriom

| Функция | Panel v2 (`centralpanel-v2`) | Плагин Azuriom (`v2.1.x`) |
|---|---|---|
| Отдельный хостинг PHP 8.2+ | Да | Нет (внутри Azuriom 1.1+) |
| Нужен ли `API-extender` | Только при связи с Azuriom | **Нет** (нативное API Azuriom) |
| Режим только Microsoft | ✅ Игроки, роли и Bearer API встроены | ✅ Поддержка Hybrid / Microsoft |
| Мульти-инстансы, Loaders (`Vanilla`/Forge/Fabric/NeoForge/Quilt) | ✅ | ✅ |
| Проводник `Ignore`, опц. моды, вайтлист, тех. работы | ✅ | ✅ |
| CurseForge, CDN Cloudflare R2, UI Studio 1:1, Discord RPC | ✅ | ✅ |
| Анонимизированные логи (`CC-XXXX-XXXX`) | ✅ | ✅ |
| RBAC, 2FA (TOTP) и аудит-логи | ✅ Только панель | Управляется Azuriom |
| Встроенные новости | ✅ Только панель | Нативные новости Azuriom |

![CentralCorp Panel v2](/img/v2/panel-dashboard.png)
