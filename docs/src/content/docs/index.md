---
title: "Aether Panel Documentation"
description: "Documentation for installing, running, using and extending Aether Panel. It describes what the code does today; when a feature is experimental or only…"
---

Documentation for installing, running, using and extending Aether Panel. It describes what the code does today; when a feature is experimental or only partly implemented, its page says so.

> The product is called Aether Panel. The Go module, the binary and some identifiers (`skypanel` container, `SKYPANEL_*` environment variables, `skypanel_auth` cookie) still use the name SkyPanel.

The same documentation is available in Spanish in [`docs/es`](/es/), with the same file names.

## Start here

1. [Installation guide](/setup/installation/): requirements, the installer and its options, updating and uninstalling.
2. [Getting started](/general/getting-started/): from a fresh install to the first running server.
3. [Core concepts](/general/concepts/): nodes, servers, templates, users, roles and permissions, SFTP.
4. [Panel usage](/general/usages/): where everything is in the interface.
5. [Frequently asked questions](/general/faq/) and [Troubleshooting](/setup/troubleshooting/).

## Installation and operation

| Page | Contents |
|------|----------|
| [Installation guide](/setup/installation/) | Supported systems, `install.sh` options, domain and HTTPS, nodes, updates, uninstall |
| [Troubleshooting](/setup/troubleshooting/) | Known failures and how to fix them |
| [Docker documentation](/docker/) | Running the panel with Docker Compose, volumes, runtime images, development setup |
| [Docker quick reference](/docker/quick-reference/) | Everyday Docker commands for the panel |
| [Docker socket and permissions](/docker/socket-permissions/) | Access to the Docker socket and permission errors |
| [Configuration](/backend/configuration/) | Every configuration key, its default and its environment variable |
| [CLI commands](/reference/cli-commands/) | Every command and flag of the binary |

## Features

User and administrator guides, one page per feature. Full list: [Features](/features/).

- Server pages: [overview and statistics](/features/server-statistics/), [settings](/features/server-settings/), [`server.properties` editor](/features/server-properties/), [game version](/features/game-versions/), [modpacks and plugins](/features/modpacks-and-plugins/), [world map](/features/world-map/), [scheduled tasks](/features/scheduled-tasks/), [backups](/features/backups/), [file history](/features/file-history/), [crash reports](/features/crash-reports/), [notifications](/features/server-notifications/), [subdomains](/features/subdomains/), [install from GitHub](/features/github/), [AI assistant](/features/ai-assistant/) and its [work with files](/features/ai-agent/).
- Server lifecycle: [cloning](/features/cloning/), [sub-servers](/features/sub-servers/), [transfers](/features/server-transfers/).
- Panel administration: [dashboard and nodes](/features/dashboard-and-nodes/), [activity and access log](/features/activity-and-access-log/), [database hosts](/features/database-hosts/), [panel settings](/features/panel-settings/), [templates](/features/templates/), [panel updates](/features/panel-updates/), [billing integration and sign-in links](/features/provisioning-and-sso/).

## Integrations

| Page | Contents |
|------|----------|
| [Email](/general/email/) | Email providers and templates |
| [Discord and notifications](/general/discord/) | Panel webhooks and embeds |
| [Captcha / anti-bot](/general/turnstile/) | Built-in anti-bot check (on by default, no keys) and optional Cloudflare Turnstile |
| [Uptime tracking](/general/uptime/) | How server availability is recorded and shown |
| [License system](/general/license/) | License checks against the external API |

## Security and permissions

| Page | Contents |
|------|----------|
| [Security](/general/security/) | Recommendations for administrators, two-step sign-in, sessions, SSH keys, hardening |
| [Permissions reference](/general/scopes-reference/) | Every scope, default roles, server owner and sub-users, API key permissions |
| [Security internals](/backend/security/) | Scopes, JWT between panel and nodes, SFTP server, HTTP protections |
| [Kernel isolation](/general/security-unshare/) | `openat2` and `unshare` |

## Reference

| Page | Contents |
|------|----------|
| [API reference](/reference/api-reference/) | Index of the HTTP API, split by area: [conventions](/reference/api/conventions/), [authentication](/reference/api/authentication/), [servers](/reference/api/servers/), [server content](/reference/api/server-content/), [accounts](/reference/api/accounts/), [panel administration](/reference/api/panel-admin/), [provisioning](/reference/api/provisioning/), [external transfer](/reference/api/external-transfer/), [daemon](/reference/api/daemon/) |
| [CLI commands](/reference/cli-commands/) | Commands and flags |
| [Extensions](/reference/extensions/) | Extension packages: manifest, pages, events, installation |
| [Conditions (CEL)](/general/conditions-cel/) | Condition expressions used by templates and operations |
| [Server files and archives](/general/files-compression/) | File server, archive and extract rules |

## Backend internals

| Page | Contents |
|------|----------|
| [01. Overview](/backend/overview/) | Code layout, panel and daemon modes |
| [02. Configuration](/backend/configuration/) | `config.json`, environment variables and panel settings |
| [03. Database](/backend/database/) | Models, tables and migrations |
| [04. Servers](/backend/servers/) | Environments, lifecycle, scheduler, disk limit, reconnection, subdomains |
| [05. API layer](/backend/api-layer/) | Routes, middleware, authentication, OAuth2 |
| [06. Operations engine](/backend/operations/) | Install and task operations, downloads, conditions |
| [07. CLI](/backend/cli/) | How the command line is built |
| [08. WebSocket](/backend/websocket/) | Real-time console, stats and status |
| [09. Security](/backend/security/) | Permissions, tokens, SFTP, HTTP protections |
| [10. Remaining packages](/backend/remaining-packages/) | Other packages under `internal/` and `pkg/` |
| [11. Services](/backend/services/) | Business services in `internal/services` |
| [12. Console input](/backend/rcon-telnet/) | stdin, RCON, Telnet and RCON over WebSocket |
| [13. Processes and metrics](/backend/process-metrics/) | Process management, metrics history, node sampling |
| [14. AI agent toolkit](/backend/ai-toolkit/) | The assistant's file tools: agent loop, Gemini function calling, isolation, confirmations, audit |

## Frontend internals

| Page | Contents |
|------|----------|
| [01. Architecture](/frontend/architecture/) | Structure of `client/frontend` (Astro and React) |
| [02. API consumption](/frontend/endpoints/) | API client, errors, how the UI calls the backend |
| [03. Components](/frontend/components/) | Interface components and layout |
| [04. AI features](/frontend/ai/) | AI features in the interface (overview) |
| [05. Translations](/frontend/translations/) | Internationalization; English is the default language |
| [06. Pages](/frontend/pages/) | Routing and pages |
| [07. Detailed reference](/frontend/components-detailed/) | Components, hooks and contexts in detail |
| [08. AI in detail](/frontend/ai-detailed/) | AI features in detail |

## Legal

- [Terms and conditions](/general/terms/)
- [Privacy policy](/general/privacy/)
