---
title: "Documentación de Aether Panel"
description: "Documentación para instalar, operar, usar y ampliar Aether Panel. Describe lo que hace el código hoy; cuando una funcionalidad es experimental o está…"
---

Documentación para instalar, operar, usar y ampliar Aether Panel. Describe lo que hace el código hoy; cuando una funcionalidad es experimental o está implementada solo en parte, su página lo indica.

> El producto se llama Aether Panel. El módulo de Go, el binario y algunos identificadores (contenedor `skypanel`, variables de entorno `SKYPANEL_*`, cookie `skypanel_auth`) conservan el nombre SkyPanel.

La misma documentación está disponible en inglés en [`docs/en`](/), con los mismos nombres de archivo.

## Por dónde empezar

1. [Guía de instalación](/es/setup/installation/): requisitos, el instalador y sus opciones, actualización y desinstalación.
2. [Primeros pasos](/es/general/getting-started/): de una instalación nueva al primer servidor en marcha.
3. [Conceptos básicos](/es/general/concepts/): nodos, servidores, plantillas, usuarios, roles y permisos, SFTP.
4. [Uso del panel](/es/general/usages/): dónde está cada cosa en la interfaz.
5. [Preguntas frecuentes](/es/general/faq/) y [Solución de problemas](/es/setup/troubleshooting/).

## Instalación y operación

| Página | Contenido |
|--------|-----------|
| [Guía de instalación](/es/setup/installation/) | Sistemas compatibles, opciones de `install.sh`, dominio y HTTPS, nodos, actualizaciones, desinstalación |
| [Solución de problemas](/es/setup/troubleshooting/) | Fallos conocidos y cómo resolverlos |
| [Documentación Docker](/es/docker/) | El panel con Docker Compose, volúmenes, imágenes de ejecución, entorno de desarrollo |
| [Referencia rápida de Docker](/es/docker/quick-reference/) | Comandos de Docker de uso diario para el panel |
| [Socket de Docker y permisos](/es/docker/socket-permissions/) | Acceso al socket de Docker y errores de permisos |
| [Configuración](/es/backend/configuration/) | Todas las claves de configuración, su valor por defecto y su variable de entorno |
| [Comandos CLI](/es/reference/cli-commands/) | Todos los comandos y opciones del binario |

## Funcionalidades

Guías para usuarios y administradores, una página por funcionalidad. Lista completa: [Funcionalidades](/es/features/).

- Páginas del servidor: [resumen y estadísticas](/es/features/server-statistics/), [configuración](/es/features/server-settings/), [editor de `server.properties`](/es/features/server-properties/), [versión del juego](/es/features/game-versions/), [modpacks y plugins](/es/features/modpacks-and-plugins/), [mapa del mundo](/es/features/world-map/), [tareas programadas](/es/features/scheduled-tasks/), [copias de seguridad](/es/features/backups/), [historial de archivos](/es/features/file-history/), [informes de caída](/es/features/crash-reports/), [notificaciones](/es/features/server-notifications/), [subdominios](/es/features/subdomains/), [instalar desde GitHub](/es/features/github/), [asistente de IA](/es/features/ai-assistant/) y su [trabajo con archivos](/es/features/ai-agent/).
- Ciclo de vida del servidor: [clonación](/es/features/cloning/), [subservidores](/es/features/sub-servers/), [transferencias](/es/features/server-transfers/).
- Administración del panel: [panel de inicio y nodos](/es/features/dashboard-and-nodes/), [actividad y registro de accesos](/es/features/activity-and-access-log/), [hosts de bases de datos](/es/features/database-hosts/), [configuración del panel](/es/features/panel-settings/), [plantillas](/es/features/templates/), [actualizaciones del panel](/es/features/panel-updates/), [integración con facturación y enlaces de acceso](/es/features/provisioning-and-sso/).

## Integraciones

| Página | Contenido |
|--------|-----------|
| [Correo electrónico](/es/general/email/) | Proveedores de correo y plantillas |
| [Discord y notificaciones](/es/general/discord/) | Webhooks y embeds del panel |
| [Captcha / anti-bots](/es/general/turnstile/) | Comprobación anti-bots propia (activada por defecto, sin claves) y Cloudflare Turnstile opcional |
| [Seguimiento de disponibilidad](/es/general/uptime/) | Cómo se registra y se muestra la disponibilidad de los servidores |
| [Sistema de licencias](/es/general/license/) | Comprobación de licencias contra la API externa |

## Seguridad y permisos

| Página | Contenido |
|--------|-----------|
| [Seguridad](/es/general/security/) | Recomendaciones para administradores, inicio de sesión en dos pasos, sesiones, claves SSH, endurecimiento |
| [Referencia de permisos](/es/general/scopes-reference/) | Todos los scopes, roles por defecto, propietario y subusuarios, permisos de las claves API |
| [Seguridad (interna)](/es/backend/security/) | Scopes, JWT entre panel y nodos, servidor SFTP, protecciones HTTP |
| [Aislamiento del kernel](/es/general/security-unshare/) | `openat2` y `unshare` |

## Referencia

| Página | Contenido |
|--------|-----------|
| [Referencia de la API](/es/reference/api-reference/) | Índice de la API HTTP, dividida por áreas: [convenciones](/es/reference/api/conventions/), [autenticación](/es/reference/api/authentication/), [servidores](/es/reference/api/servers/), [contenido del servidor](/es/reference/api/server-content/), [cuentas](/es/reference/api/accounts/), [administración del panel](/es/reference/api/panel-admin/), [aprovisionamiento](/es/reference/api/provisioning/), [transferencia externa](/es/reference/api/external-transfer/), [daemon](/es/reference/api/daemon/) |
| [Comandos CLI](/es/reference/cli-commands/) | Comandos y opciones |
| [Extensiones](/es/reference/extensions/) | Paquetes de extensión: manifiesto, páginas, eventos, instalación |
| [Condiciones (CEL)](/es/general/conditions-cel/) | Expresiones de condición que usan las plantillas y las operaciones |
| [Archivos del servidor y archivos comprimidos](/es/general/files-compression/) | Servidor de archivos, reglas de compresión y extracción |

## Funcionamiento interno del backend

| Página | Contenido |
|--------|-----------|
| [01. Visión general](/es/backend/overview/) | Estructura del código, modos panel y daemon |
| [02. Configuración](/es/backend/configuration/) | `config.json`, variables de entorno y configuración del panel |
| [03. Base de datos](/es/backend/database/) | Modelos, tablas y migraciones |
| [04. Servidores](/es/backend/servers/) | Entornos, ciclo de vida, tareas programadas, límite de disco, reconexión, subdominios |
| [05. Capa API](/es/backend/api-layer/) | Rutas, middleware, autenticación, OAuth2 |
| [06. Motor de operaciones](/es/backend/operations/) | Operaciones de instalación y de tareas, descargas, condiciones |
| [07. CLI](/es/backend/cli/) | Cómo está construida la línea de comandos |
| [08. WebSocket](/es/backend/websocket/) | Consola, estadísticas y estado en tiempo real |
| [09. Seguridad](/es/backend/security/) | Permisos, tokens, SFTP, protecciones HTTP |
| [10. Paquetes restantes](/es/backend/remaining-packages/) | Otros paquetes de `internal/` y `pkg/` |
| [11. Servicios](/es/backend/services/) | Servicios de negocio de `internal/services` |
| [12. Entrada de consola](/es/backend/rcon-telnet/) | stdin, RCON, Telnet y RCON sobre WebSocket |
| [13. Procesos y métricas](/es/backend/process-metrics/) | Gestión de procesos, historial de métricas, muestreo del nodo |
| [14. Kit de herramientas del agente de IA](/es/backend/ai-toolkit/) | Las herramientas de archivos del asistente: bucle del agente, function calling de Gemini, aislamiento, confirmaciones, auditoría |

## Funcionamiento interno del frontend

| Página | Contenido |
|--------|-----------|
| [01. Arquitectura](/es/frontend/architecture/) | Estructura de `client/frontend` (Astro y React) |
| [02. Consumo de la API](/es/frontend/endpoints/) | Cliente de la API, errores, cómo llama la interfaz al backend |
| [03. Componentes](/es/frontend/components/) | Componentes de la interfaz y estructura de la pantalla |
| [04. Funciones de IA](/es/frontend/ai/) | Funciones de IA en la interfaz (visión general) |
| [05. Traducciones](/es/frontend/translations/) | Internacionalización; el inglés es el idioma por defecto |
| [06. Páginas](/es/frontend/pages/) | Rutas y páginas |
| [07. Referencia detallada](/es/frontend/components-detailed/) | Componentes, hooks y contextos en detalle |
| [08. IA en detalle](/es/frontend/ai-detailed/) | Funciones de IA en detalle |

## Legal

- [Términos y condiciones](/es/general/terms/)
- [Política de privacidad](/es/general/privacy/)
