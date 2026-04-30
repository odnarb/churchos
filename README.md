# churchOS

`churchOS` is a web-first operating portal for churches.

The first wedge is not "all church software."
It is ministry operations plus care coordination:

- shared calendar
- serving plans
- people and family visibility
- care follow-up tracking

This repository starts with product docs first so the build is driven by a real wedge instead of platform sprawl.

## Current State

- marketing landing page in `apps/web`
- operator portal with dashboard, calendar, events, serving, tasks, activity, people, and teams
- NestJS API in `apps/api` with mock or local Firestore persistence
- backend-backed demo auth with HTTP-only cookie sessions
- shared domain types in `packages/shared`

## Architecture

The backend now runs on NestJS in `apps/api`.
The current implementation preserves the existing v0 API behavior while the source shape moves into Nest modules for auth, churches, public volunteer responses, early access, and health.
Next backend work should continue splitting the church workflow surface into people, groups, events, serving, care, comments, notifications, and activity modules.

The steering docs are:

- `docs/CHURCHOS-V0.md`
- `docs/ARCHITECTURE.md`
- `docs/API-CONTRACT.md`
- `docs/WEB-ROUTES.md`

## Docs

- `docs/README.md`
- `docs/CHURCHOS-V0.md`
- `docs/CHURCHOS-LANDING-PAGE.md`
- `docs/CHURCHOS-VALIDATION-PLAN.md`
- `docs/LOCAL-FIRESTORE.md`
- `docs/PUBLIC-DEV-URL.md`
- `docs/STATUS.md`
- `docs/DEMO-SCRIPT.md`
- `docs/OUTREACH-TRACKER.csv`
- `docs/OUTREACH-TRACKER-GUIDE.md`

## Next Run Path

Once dependencies are installed:

- `npm run dev:api`
- `npm run dev:api:firestore`
- `npm run dev:web`
- `npm run dev:web:public`
- `npm run pm2:web:public:start`

The web app will use demo data by default and will switch to the API when `http://localhost:4000` is available.

`npm run dev:web:public` now runs through the house public-service wrapper in `/home/brandon/house-ops/scripts/public-dev-service.js`. That wrapper provisions or reuses the named tunnel `churchos-web-local`, verifies the public URL with a real HTTP request, and writes the result to `.runtime/public/churchos-web.json`.

If you want the public URL to stay supervised, `npm run pm2:web:public:start` runs the same wrapper through PM2 using `ecosystem.config.cjs`.

## Runtime Persistence

Available local modes:

- mock file persistence at `data/runtime/mock-db.json`
- Firestore-backed local persistence using `./k.json`

Deployment is still intentionally deferred.

## Current Auth

- sign in through the API at `/auth/sign-in`
- operator routes are protected by a NestJS church-context guard
- sessions persist in the selected local runtime mode, so restarting the API no longer signs operators out
