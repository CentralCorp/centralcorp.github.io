---
title: "Cloudflare R2 CDN: stop overloading your web hosting"
description: Simple step-by-step guide to hosting your mods and files for free up to 10 GB on Cloudflare R2.
---

# Cloudflare R2 CDN (explained simply)

When 50 players download a 500 MB modpack from a small web host, your bandwidth vanishes fast. **[Cloudflare R2](https://developers.cloudflare.com/r2/)** solves this **for free**: players download at full speed from Cloudflare's global network!

![Cloudflare R2 CDN configuration](/img/v2/en/panel-cdn.webp)

## 1. What is free on Cloudflare R2

- **Storage**: **10 GB** stored at the same time (if you delete files, your used space drops right back down).
- **Writes (Class A)**: **1 million / month** (more than enough for hundreds of syncs).
- **Reads (Class B)**: **10 million / month**.
- **Outbound bandwidth (player downloads)**: **€0 (unlimited)**.

## 2. Set up R2 in 5 simple steps

1. Create an account on **[Cloudflare](https://dash.cloudflare.com/)** → open **R2 Object Storage**.
2. Click **Create Bucket** and give it a simple name (e.g., `centralcorp-files`).
3. In the bucket's **Settings** tab, enable public access via a **custom domain** (e.g., `https://cdn.yoursite.com`, recommended) or the `r2.dev` URL.
4. Go back to the R2 page → **Manage R2 API Tokens** → **Create API Token** with **Object Read & Write** permission on your bucket.
5. Copy the details into **CDN (R2)** in your panel or plugin:
   - **S3 Endpoint**: `https://<YOUR_ID>.r2.cloudflarestorage.com`
   - **Access Key ID**
   - **Secret Access Key**
   - **Region**: leave as `auto`
   - **Public URL**: `https://cdn.yoursite.com` (no trailing `/`)

## 3. Upload and clean up your files

- **Test connection**: instantly checks that your keys work.
- **Sync**: uploads **only new or modified files**, in parallel (super fast!).
- **Purge orphans**: deletes old files that no longer exist on your instance, with a **live progress bar**.
- **Fallback to origin**: leave **disabled** if you want 100% of downloads to come from R2 without ever touching your web hosting.
