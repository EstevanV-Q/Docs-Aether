---
title: "Funcionalidades"
description: "Guías para usuarios y administradores sobre las funcionalidades de Aether Panel. Cada página explica qué hace la funcionalidad, cómo funciona, cómo se usa…"
---

Guías para usuarios y administradores sobre las funcionalidades de Aether Panel. Cada página explica qué hace la funcionalidad, cómo funciona, cómo se usa desde el panel y desde la API, las claves de configuración de las que depende, sus límites y los errores conocidos con su solución.

Para el detalle completo de los endpoints, consulte la [referencia de la API](/es/reference/api-reference/); para cada clave de configuración y su variable de entorno, [Configuración](/es/backend/configuration/); para los permisos, la [referencia de scopes](/es/general/scopes-reference/).

## Páginas del servidor

| Página | Contenido |
|--------|-----------|
| [Resumen y estadísticas del servidor](/es/features/server-statistics/) | Pestaña de resumen: tarjetas y gráficas en vivo, historial de rendimiento, disponibilidad, jugadores y horas punta |
| [Configuración del servidor](/es/features/server-settings/) | Pestaña de configuración: nombre y descripción, límites de recursos, puertos, arranque automático y reinicio tras caída |
| [Editor de propiedades del servidor](/es/features/server-properties/) | Editor experimental de `server.properties` para servidores Minecraft Java |
| [Versión del juego](/es/features/game-versions/) | Cambio experimental de versión del juego con un clic (plantillas Paper y vanilla) |
| [Modpacks y plugins](/es/features/modpacks-and-plugins/) | Instalación de modpacks desde Modrinth y CurseForge; explorador de plugins de Modrinth |
| [Mapa del mundo](/es/features/world-map/) | Instalación de BlueMap y Dynmap y visor del mapa integrado en el panel |
| [Tareas programadas](/es/features/scheduled-tasks/) | Tareas cron y manuales: pasos, permisos y límites |
| [Copias de seguridad](/es/features/backups/) | Copias manuales y programadas, restauración, puntos de restauración, límite por servidor, copias externas en S3 (periódicas y por tarea) |
| [Historial de archivos](/es/features/file-history/) | Versiones guardadas de los archivos editados en el panel, comparación y restauración |
| [Detección de caídas e informes de caída](/es/features/crash-reports/) | Cómo se detectan las caídas, reinicio automático e informes de caída |
| [Notificaciones del servidor](/es/features/server-notifications/) | Avisos por servidor a Discord, Telegram o un webhook firmado |
| [Subdominios automáticos (Cloudflare)](/es/features/subdomains/) | Subdominios de servidor y registros SRV de Minecraft gestionados mediante Cloudflare |
| [Instalar desde GitHub](/es/features/github/) | Conectar la cuenta de GitHub e instalar un repositorio (también privado) y su rama en un servidor |
| [Asistente de IA y análisis de registros](/es/features/ai-assistant/) | Chat del asistente, análisis de la consola y «Explicar con IA» (Gemini) |
| [Asistente de IA: trabajar con archivos](/es/features/ai-agent/) | Lo que el asistente puede hacer con los archivos de un servidor, aprobaciones, dónde quedan registrados los cambios, privacidad, límites |

## Ciclo de vida del servidor

| Página | Contenido |
|--------|-----------|
| [Clonar servidores](/es/features/cloning/) | Clonación experimental de servidores: qué se copia, puertos y permisos |
| [Subservidores (Splitter)](/es/features/sub-servers/) | División de los recursos de un servidor en subservidores |
| [Transferencias de servidores](/es/features/server-transfers/) | Traslado de un servidor a otro nodo y migración a otro panel |

## Administración del panel

| Página | Contenido |
|--------|-----------|
| [Panel de inicio y nodos](/es/features/dashboard-and-nodes/) | Cifras del panel de inicio, páginas de nodos, historial de red, avisos de disco, comprobación de puertos y precarga de imágenes |
| [Registro de actividad y registros de acceso](/es/features/activity-and-access-log/) | Registro de actividad por servidor y registros de inicio de sesión del panel |
| [Hosts de bases de datos y bases de datos de servidor](/es/features/database-hosts/) | Hosts MySQL/MariaDB y bases de datos por servidor |
| [Configuración del panel](/es/features/panel-settings/) | La página de configuración del panel, sus pestañas y los interruptores de funciones experimentales |
| [Plantillas](/es/features/templates/) | Plantillas locales y de la comunidad, el editor visual de plantillas, reglas de subida y repositorios de plantillas |
| [Actualizaciones del panel](/es/features/panel-updates/) | Comprobación de actualizaciones y autoactualización del panel y sus nodos |
| [Integración con facturación: API de aprovisionamiento y enlaces de acceso](/es/features/provisioning-and-sso/) | Claves de API, productos, rutas de aprovisionamiento `/api/v1` y enlaces de acceso de un solo uso |

## Guías relacionadas en otras secciones

- [Seguimiento de disponibilidad](/es/general/uptime/)
- Integraciones del panel con [correo electrónico](/es/general/email/) y [Discord](/es/general/discord/)
- [Captcha / anti-bots (comprobación propia y Turnstile)](/es/general/turnstile/)
- [Compresión de archivos](/es/general/files-compression/)
- [Extensiones](/es/reference/extensions/)
