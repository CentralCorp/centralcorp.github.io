---
title: "UI Studio: No-Code Launcher Customization"
description: Full guide to CentralCorp UI Studio — 1:1 live preview, Lucide icons, Google Fonts, 5 languages, static pages, Logs tab customization, and JSON presets.
---

# UI Studio (Canva-like Visual Editor)

**UI Studio** (*Interface → UI Studio*) lets you customize **every screen** of the launcher without writing code: Home, Login (Azuriom, Microsoft, Hybrid), Settings (Accounts, RAM, Launch, Mods, Skin, Language, Logs), and **static custom pages**.

![CentralCorp UI Studio](/img/v2/panel-ui-studio.png)

- **Live 1:1 preview** at `980×552`, `1280×720`, and `1920×1080` with Canva-style alignment guides.
- **Protected essential elements**: Play, Settings, Login, *Forgot password* / *No account?* cannot be deleted, but every visual property (text, color, font, icon, radius, blur, shadow, hover/active states, position) is customizable.
- **Free blocks & parent/child linking**: reposition the navbar or settings sidebar, link/unlink buttons, add backdrop blocks, rich text, images, videos, or dropdown menus.
- **Icons & Fonts**: searchable Lucide vector library + custom PNG uploads + Google Fonts.
- **Static custom pages**: no scripts allowed — strictly safe text, images, videos, and customizable Back buttons.
- **Per-language overrides** (`FR`, `EN`, `ES`, `DE`, `RU`) and **JSON preset Export/Import**.

## Customizing the Settings Logs Tab

Under **Settings → Logs**, every element is independent and customizable:
- **Logs Tab** (`settings_logs_tab`)
- **Logs Title** (`settings_logs_title`)
- **Logs Info Text** (`settings_logs_info`) — independent multiline rich-text editor
- **Anonymized Logs Viewer** (`settings_logs_viewer`)
- **Refresh Button** (`settings_logs_refresh_btn`)
- **Send Logs Button** (`settings_logs_send_btn`)
- **Support Report ID** (`settings_logs_report_id`) — visible as a sample in UI Studio, **hidden in the real launcher** until a player sends logs or hits an error.

![UI Studio Logs Tab](/img/v2/panel-ui-studio-logs.png)
