# Public Dev URL

Last updated: 2026-03-23

`churchOS` exposes its local Vite web app through the house public-service runner in `/home/brandon/house-ops/scripts/public-dev-service.js`.

## What This Guarantees

- fixed local port at `127.0.0.1:4173` unless overridden
- fixed named tunnel ID by default: `churchos-web-local`
- real HTTP readiness check against the local service
- real HTTP readiness check against the public URL before the service is considered ready
- machine-readable metadata at `.runtime/public/churchos-web.json`

## Start Without PM2

```bash
cd /home/brandon/churchos
npm run dev:web:public
```

The wrapper keeps the process alive and prints the public URL once it is queryable.

## Start With PM2

```bash
cd /home/brandon/churchos
npm run pm2:web:public:start
```

Useful follow-up commands:

- `npm run pm2:web:public:restart`
- `npm run pm2:web:public:stop`
- `npm run pm2:web:public:logs`

PM2 manages `ecosystem.config.cjs`, which runs the house public-service wrapper instead of the raw Vite process.

## Query The Public URL Programmatically

Read the metadata file:

```bash
cd /home/brandon/churchos
jq -r '.queryUrl' .runtime/public/churchos-web.json
```

Then query it directly:

```bash
curl -fsSL "$(jq -r '.queryUrl' .runtime/public/churchos-web.json)"
```

Useful fields:

- `publicUrl`
- `queryUrl`
- `inspectUrl`
- `state`
- `publicReadyAt`

## Environment Overrides

- `HOUSE_OPS_ROOT`
- `CHURCHOS_WEB_HOST`
- `CHURCHOS_WEB_PORT`
- `CHURCHOS_TUNNEL_PROTOCOL`
- `CHURCHOS_TUNNEL_ID`
- `CHURCHOS_PUBLIC_HEALTH_PATH`
- `CHURCHOS_PUBLIC_METADATA_FILE`

## Requirements

- `devtunnel` installed
- `devtunnel user login` completed once on the machine
- PM2 installed if supervised sticky service is desired
