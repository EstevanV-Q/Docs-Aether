---
title: "Features"
description: "User and administrator guides for Aether Panel features. Each page explains what the feature does, how it works, how to use it from the panel and the API,…"
---

User and administrator guides for Aether Panel features. Each page explains what the feature does, how it works, how to use it from the panel and the API, the configuration keys it depends on, its limits, and known errors with their fixes.

For full endpoint details see the [API reference](/reference/api-reference/); for every configuration key and its environment variable see [Configuration](/backend/configuration/); for permissions see the [scopes reference](/general/scopes-reference/).

## Server pages

| Page | What it covers |
|------|----------------|
| [Server overview and statistics](/features/server-statistics/) | Overview tab: live cards and charts, performance history, availability, players and peak hours |
| [Server settings](/features/server-settings/) | Settings tab: name and description, resource limits, ports, auto-start and crash restart flags |
| [Server properties editor](/features/server-properties/) | Experimental `server.properties` editor for Minecraft Java servers |
| [Game version](/features/game-versions/) | Experimental one-click game version switch (Paper and vanilla templates) |
| [Modpacks and plugins](/features/modpacks-and-plugins/) | Modpack install from Modrinth and CurseForge; Modrinth plugin browser |
| [World map](/features/world-map/) | BlueMap and Dynmap install and the in-panel map viewer |
| [Scheduled tasks](/features/scheduled-tasks/) | Cron and manual tasks: steps, permissions, limits |
| [Backups](/features/backups/) | Manual and scheduled backups, restore, restore points, per-server cap, S3 off-site copies (periodic and per task) |
| [File history](/features/file-history/) | Saved versions of files edited in the panel, diff and restore |
| [Crash detection and crash reports](/features/crash-reports/) | How crashes are detected, automatic restart, crash reports |
| [Server notifications](/features/server-notifications/) | Per-server alerts to Discord, Telegram or a signed webhook |
| [Automatic subdomains (Cloudflare)](/features/subdomains/) | Server subdomains and Minecraft SRV records managed through Cloudflare |
| [Install from GitHub](/features/github/) | Connect a GitHub account and install a repository (private ones too) and its branch into a server |
| [AI assistant and log analysis](/features/ai-assistant/) | Server assistant chat, console analysis and "Explain with AI" (Gemini) |
| [AI assistant: working with files](/features/ai-agent/) | What the assistant can do with a server's files, approvals, where changes are recorded, privacy, limits |

## Server lifecycle

| Page | What it covers |
|------|----------------|
| [Cloning servers](/features/cloning/) | Experimental server cloning: what is copied, ports, permissions |
| [Sub-servers (Splitter)](/features/sub-servers/) | Splitting a server's resources into sub-servers |
| [Server transfers](/features/server-transfers/) | Moving a server to another node, and migrating it to another panel |

## Panel administration

| Page | What it covers |
|------|----------------|
| [Dashboard and nodes](/features/dashboard-and-nodes/) | Dashboard figures, node pages, network history, disk alerts, port checks, image prefetch |
| [Activity log and access records](/features/activity-and-access-log/) | Per-server activity log and panel sign-in records |
| [Database hosts and server databases](/features/database-hosts/) | MySQL/MariaDB hosts and per-server databases |
| [Panel settings](/features/panel-settings/) | The Panel Settings page, its tabs and the experimental feature switches |
| [Templates](/features/templates/) | Local and community templates, the visual template editor, upload rules, template repositories |
| [Panel updates](/features/panel-updates/) | Update check and in-panel self-update for the panel and its nodes |
| [Billing integration: provisioning API and sign-in links](/features/provisioning-and-sso/) | API keys, products, `/api/v1` provisioning routes and one-time sign-in links |

## Related guides elsewhere

- [Uptime tracking](/general/uptime/)
- [Email](/general/email/) and [Discord](/general/discord/) panel integrations
- [Captcha / anti-bot (built-in check and Turnstile)](/general/turnstile/)
- [File compression](/general/files-compression/)
- [Extensions](/reference/extensions/)
