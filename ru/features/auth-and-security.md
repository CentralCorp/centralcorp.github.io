---
title: "Auth, RBAC, 2FA, аудит и логи"
description: Azuriom, Microsoft Entra ID, Hybrid auth, тех. работы, RBAC/2FA панели и анонимизированные логи игроков.
---

# Auth, безопасность, RBAC, 2FA и логи

- **Авторизация**: Azuriom, Microsoft ([портал Azure / Entra ID](https://portal.azure.com/)) или Hybrid.
- **Тех. работы и вайтлист**: *Инстансы → Whitelist / Тех. работы* vs *Сервер и конфиг → Глобальные тех. работы*.
- **Только Panel v2**: **RBAC**, **2FA (TOTP QR)** и **Журнал аудита** (IP по клику + автоочистка). В плагине этим управляет Azuriom.
- **Панель и плагин**: **Анонимизированные логи сбоев** (`CC-XXXX-XXXX`), отправляемые безопасно через Rust.

![RBAC](/img/v2/panel-rbac.png)
![Аудит-логи](/img/v2/panel-audit-logs.png)
![Логи игроков](/img/v2/panel-player-logs.png)
