---
title: "Cloudflare R2 CDN: Differential Sync & Bandwidth"
description: Host game files on Cloudflare R2 (10 GB free concurrent storage, zero egress) with parallel upload and live purge progress bar.
---

# Cloudflare R2 CDN

Offload launcher downloads onto **[Cloudflare R2](https://developers.cloudflare.com/r2/)** so players don't exhaust shared-hosting bandwidth.

![Cloudflare R2 CDN Settings](/img/v2/panel-cdn.png)

## Free Tier Quotas
- **Storage**: **10 GB** concurrent stored volume (freeing/pruning files lowers usage immediately).
- **Class A operations** (writes: `PUT`, `LIST`, `POST`): **1 million / month**.
- **Class B operations** (reads: `GET`, `HEAD`): **10 million / month**.
- **Egress bandwidth**: **\$0 / unlimited**.

## Setup Steps
1. Open the **[Cloudflare Dashboard](https://dash.cloudflare.com/)** → **R2 Object Storage** and create a bucket.
2. Enable public access with a custom domain (e.g. `https://cdn.example.com`) or `r2.dev`.
3. Create an **R2 API Token** with *Object Read & Write* permissions for your bucket.
4. Enter **Endpoint** (`https://<ACCOUNT_ID>.r2.cloudflarestorage.com`), **Bucket**, **Region** (`auto`), **Access Key**, **Secret Key**, **Public URL**, and optional **Prefix** under **Players & Game → CDN (R2)**.
5. Click **Test Connection**, then **Sync** (parallel `curl_multi` batches of 15) and **Prune Orphans** (chunked live progress bar). Disable *Fallback to origin* to strictly protect shared hosting bandwidth.
