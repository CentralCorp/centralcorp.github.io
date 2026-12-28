---
title: "CDN Cloudflare R2"
description: Храните файлы игры на Cloudflare R2 (10 ГБ бесплатно, нулевой egress) с дифференциальной синхронизацией и полосой прогресса очистки.
---

# CDN Cloudflare R2

![CDN Cloudflare R2](/img/v2/panel-cdn.png)

- **Бесплатный тариф** ([документация R2](https://developers.cloudflare.com/r2/)): **10 ГБ** одновременно хранимого объёма, **1 млн** операций класса A/мес., **10 млн** операций класса B/мес., **бесплатный egress**.
- Создайте бакет и токен *Object Read & Write* в **[Dashboard Cloudflare](https://dash.cloudflare.com/)**, заполните Endpoint, Bucket, Region (`auto`), Access Key, Secret Key и Public URL в **CDN (R2)** и используйте **Синхронизацию** и **Очистку сирот** (с полосой прогресса).
