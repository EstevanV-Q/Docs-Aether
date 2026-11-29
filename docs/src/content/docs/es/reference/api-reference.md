---
title: "Referencia de la API"
description: "Aether Panel se maneja mediante una API HTTP: la usa el cliente web y pueden usarla también scripts, bots y sistemas de facturación. Esta página es el punto…"
---

Aether Panel se maneja mediante una API HTTP: la usa el cliente web y pueden usarla también scripts, bots y sistemas de facturación. Esta página es el punto de entrada. Cada área tiene su propia página, con una tabla de rutas al principio y los detalles (cuerpo, parámetros de consulta, respuesta y errores) a continuación.

> El producto se llama Aether Panel. El módulo de Go, el binario y algunos identificadores (la cookie `skypanel_auth`, las variables `SKYPANEL_*`) siguen usando el nombre SkyPanel.

Todo lo que aparece aquí se ha comprobado con las rutas que registra el código (`internal/web/api`, `internal/web/auth`, `internal/web/oauth2`, `internal/web/daemon`). Cuando la página Swagger generada (`/swagger/index.html`, solo para administradores) no coincide con esta referencia, la correcta es esta referencia: varias anotaciones se corrigieron en el código, pero los archivos de Swagger que se sirven aún no se han regenerado, y algunas siguen nombrando scopes que no existen (véase [Convenciones → Swagger](/es/reference/api/conventions/#swagger)).

## Páginas

| Página | Contenido |
|--------|-----------|
| [Convenciones](/es/reference/api/conventions/) | Rutas base, formato de peticiones y respuestas, errores, códigos de estado, paginación, cabeceras, CORS, límites de frecuencia |
| [Autenticación](/es/reference/api/authentication/) | Cookie de sesión, tokens bearer, clientes OAuth2, claves de API, la protección de mismo origen, scopes, `/auth/*`, `/oauth2/token`, `/api/config` |
| [Servidores](/es/reference/api/servers/) | Lista de servidores, creación, eliminación, encendido, consola, estadísticas, definición, variables, puertos, usuarios, actividad, subdominio, clonación, traslado, IA, WebSocket |
| [Contenido del servidor](/es/reference/api/server-content/) | Archivos, archivos comprimidos, historial de archivos, plugins, modpacks, mapa del mundo, copias de seguridad, tareas, bases de datos |
| [Cuentas y usuarios](/es/reference/api/accounts/) | La cuenta propia (perfil, 2FA, clientes OAuth2, claves SSH), ajustes de usuario, usuarios, roles, actividad de acceso |
| [Administración del panel](/es/reference/api/panel-admin/) | Nodos, configuración, claves de API, plantillas, versiones de juego, hosts de bases de datos, extensiones, disponibilidad |
| [Aprovisionamiento / facturación](/es/reference/api/provisioning/) | Productos y las rutas `/api/v1` para WHMCS, Paymenter y similares |
| [Transferencia externa](/es/reference/api/external-transfer/) | Copia de los archivos de un servidor desde otro Aether Panel |
| [Daemon](/es/reference/api/daemon/) | Las rutas `/daemon` a las que llama el panel en cada nodo |

## Inicio rápido

Cree un cliente OAuth2 en **Configuración de la cuenta → OAuth** (o con `POST /api/self/oauth2`), cámbielo por un token y envíe el token en una cabecera bearer. El cliente actúa con todos los permisos de la cuenta:

```bash
TOKEN=$(curl -s -X POST https://panel.example.com/oauth2/token \
  -d grant_type=client_credentials \
  -d client_id=CLIENT_ID \
  -d client_secret=CLIENT_SECRET | jq -r .access_token)

curl -s -H "Authorization: Bearer $TOKEN" https://panel.example.com/api/servers
curl -s -X POST -H "Authorization: Bearer $TOKEN" https://panel.example.com/api/servers/a1b2c3d4/start
```

A las peticiones con token bearer no les afecta la [protección de mismo origen](/es/reference/api/authentication/#protección-de-mismo-origen); a las que llevan las cookies del panel, sí.

## Mapa de rutas

Cada área enlaza con la página que la documenta.

### Autenticación

`/auth/login`, `/auth/otp`, `/auth/logout`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/reauth`, `/auth/sso`, `/auth/challenge`, `/auth/publickey`, `/auth/sftp-key` (solo para nodos), `/oauth2/token` y la ruta pública `GET /api/config`. Véase [Autenticación](/es/reference/api/authentication/).

### Servidores

`/api/servers` y `/api/servers/:serverId/...`: lista, creación, eliminación, suspensión, cambio de nombre, definición, variables, ajustes de puertos, flags, acciones de encendido, consola, estadísticas, estado, consulta del juego, métricas, informes de caída, versión del juego, notificaciones, usuarios y propietario, registro de actividad, subdominio, clonación, traslado de nodo, IA (`ai/analyze`, `ai/chat` y las confirmaciones del asistente `ai/chat/confirm`). Véase [Servidores](/es/reference/api/servers/).

### WebSocket

`GET /api/servers/:serverId/socket` transmite la consola, las estadísticas y el estado. Véase [Servidores → WebSocket](/es/reference/api/servers/#websocket).

### Archivos

`/api/servers/:serverId/file/*`, `archive/*`, `extract/*` y `file-history`. Véase [Contenido del servidor → Archivos](/es/reference/api/server-content/#archivos).

### Plugins y modpacks

`/api/servers/:serverId/plugins` y `/modpacks`. Véase [Contenido del servidor](/es/reference/api/server-content/#plugins).

### Mapa del mundo

`/api/servers/:serverId/map` y el visor firmado `/api/map-view/...`. Véase [Contenido del servidor → Mapa del mundo](/es/reference/api/server-content/#mapa-del-mundo).

### Copias de seguridad

`/api/servers/:serverId/backup/...`: lista, creación (`409 ErrBackupLimit` al superar `panel.backups.maxPerServer`), restauración, descarga, eliminación. Véase [Contenido del servidor → Copias de seguridad](/es/reference/api/server-content/#copias-de-seguridad).

### Tareas

`/api/servers/:serverId/tasks/...`. Véase [Contenido del servidor → Tareas](/es/reference/api/server-content/#tareas).

### Bases de datos del servidor

`/api/servers/:serverId/databases` y `/databasehosts`. Véase [Contenido del servidor → Bases de datos](/es/reference/api/server-content/#bases-de-datos).

### Cuenta

`/api/self/...` (perfil, 2FA, clientes OAuth2, claves SSH) y `/api/userSettings`. Véase [Cuentas y usuarios](/es/reference/api/accounts/).

### Usuarios y roles

`/api/users`, `/api/roles` y el registro de acceso `/api/activity`. Véase [Cuentas y usuarios](/es/reference/api/accounts/#usuarios).

### Nodos

`/api/nodes/...`, incluidas la comprobación de puertos y el historial de red. Véase [Administración del panel → Nodos](/es/reference/api/panel-admin/#nodos).

### Configuración

`/api/settings/...`: valores, pruebas (correo, Discord, S3, Cloudflare), licencia, actualizaciones, estado del dominio. Véase [Administración del panel → Configuración](/es/reference/api/panel-admin/#configuración).

### Claves de API

`/api/settings/apikeys`. Véase [Administración del panel → Claves de API](/es/reference/api/panel-admin/#claves-de-api).

### Plantillas

`/api/templates/...` y `/api/game-versions/:platform`. Véase [Administración del panel → Plantillas](/es/reference/api/panel-admin/#plantillas).

### Hosts de bases de datos

`/api/databasehosts/...`. Véase [Administración del panel → Hosts de bases de datos](/es/reference/api/panel-admin/#hosts-de-bases-de-datos).

### Extensiones

`/api/extensions/...` y `/api/extension-files/...`. Véase [Administración del panel → Extensiones](/es/reference/api/panel-admin/#extensiones).

### Disponibilidad

`/api/uptime` y `/api/uptime/:serverId`. Véase [Administración del panel → Disponibilidad](/es/reference/api/panel-admin/#disponibilidad).

### Aprovisionamiento / facturación

`/api/provision/products` y `/api/v1/*`. Véase [Aprovisionamiento / facturación](/es/reference/api/provisioning/).

### Transferencia externa

`/api/servers/:serverId/extransfer/*` y la ruta pública `/api/extransfer/*`. Véase [Transferencia externa](/es/reference/api/external-transfer/).

### Daemon

`/daemon`, `/daemon/features`, `/daemon/system`, `/daemon/ports`, `/daemon/network/history`, `/daemon/servers/status`, `/daemon/update`, `/daemon/update-status` y `/daemon/server/:serverId/...`, incluidas las rutas de la transferencia entre nodos para copiar copias de seguridad y pausar o reanudar las tareas y las rutas de archivos del asistente del servidor (`fs/stat`, `fs/copy`, `fs/search`). El sondeo de estado del panel (`/daemon/servers/status`) también lleva su idioma de las notificaciones en la cabecera `X-Aether-Notification-Language`. Véase [Daemon](/es/reference/api/daemon/).

## Documentación relacionada

La versión anterior de esta página, en un único archivo, recogía también detalles internos que no forman parte de la API HTTP. Ahora están documentados aquí:

- Claves de configuración y variables de entorno: [Configuración](/es/backend/configuration/)
- Línea de comandos: [Referencia de comandos CLI](/es/reference/cli-commands/)
- Tablas de la base de datos: [Base de datos](/es/backend/database/)
- Definiciones de servidor, entornos, planificador, límite de disco: [Servidores](/es/backend/servers/)
- Middleware y detalles internos del enrutado: [Capa API](/es/backend/api-layer/)
- Detalles internos del WebSocket (trackers, búfer de consola): [WebSocket](/es/backend/websocket/)
- Detalles internos de JWT, SFTP y claves de API: [Seguridad: permisos, tokens, SFTP y protecciones HTTP](/es/backend/security/)
- Cómo llama a la API el cliente web: [Consumo de la API desde el frontend](/es/frontend/endpoints/)
- Nombres de los permisos y quién los recibe: [Referencia de permisos](/es/general/scopes-reference/)
- Paquetes y eventos de las extensiones: [Extensiones](/es/reference/extensions/)
