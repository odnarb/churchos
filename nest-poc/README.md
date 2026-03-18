# nest-poc

Standalone PoC workspace for:

- NestJS API
- Firestore-first NoSQL backend (emulator-first for local development)
- React + Tailwind frontend
- Jest unit/service testing
- Cypress later for workflow-level browser tests

## Domain Direction

Current architectural direction:

- `church` is the tenant boundary
- `church membership` carries authorization roles
- core workflow records should be church-scoped

Early church membership roles:

- `owner`
- `admin`
- `leader`
- `coordinator`

## Structure

- `apps/api`: Nest API
- `apps/web`: React app (Vite + Tailwind)

## Frontend Structure

`apps/web/src` now uses a feature-first layout:

- `components/layout`: app shell and sidebar navigation
- `components/shared`: shared page scaffold and not found page
- `features/dashboard`: dashboard workflow page
- `features/calendar`: calendar workflow page
- `features/events`: event detail workflow page
- `features/serving`: serving plan workflow page
- `features/follow-up`: follow-up queue workflow page
- `lib/routes.ts`: route constants and primary nav definitions

## Prerequisites

- Node.js 20+
- npm 10+

## Install

From `nest-poc`:

```bash
npm install
```

## Local Run

Terminal 1 (Firestore emulator):

```bash
npm run emulator:firestore
```

Terminal 2 (Nest API):

```bash
npm run dev:api
```

Terminal 3 (React web):

```bash
npm run dev:web
```

## API Endpoints

- `GET /` status payload
- `GET /health` health check
- `GET /churches/:churchId/dashboard/summary` church-scoped dashboard workflow summary (Bearer token + active church membership required)
- `GET /churches/:churchId/events` first church-scoped event list endpoint (Bearer token + active church membership required)
- `GET /churches/:churchId/events/:eventId` church-scoped event detail (Bearer token + active church membership required)
- `GET /churches/:churchId/follow-up/items` church-scoped follow-up queue items (Bearer token + active church membership + allowed church role required)- `GET /churches/:churchId/teams` list ministry teams for a church (Bearer token + active church membership required)
- `GET /churches/:churchId/teams/:teamId` ministry team detail (Bearer token + active church membership required)- `POST /auth/login` issue access + refresh tokens for demo users
- `POST /auth/refresh` rotate tokens with a valid refresh token
- `POST /auth/logout` revoke the active refresh session
- `GET /auth/me` return authenticated user (Bearer token required)
- `POST /auth/current-church` persist active church preference for the authenticated user and return updated user (Bearer token required)
- `GET /auth/admin-check` example admin-only endpoint (Bearer token + admin role)

Default API port: `3000`
Default web port: `5173`

## Frontend Routes

- `/sign-in`
- `/dashboard`
- `/calendar`
- `/events/:eventId`
- `/events/:eventId/serving-plan`
- `/follow-up`

All workflow routes require authentication and redirect to `/sign-in` when no valid session exists.
The web app automatically retries protected API requests once after refreshing an expired access token.
Authenticated users can switch their active church from the header selector; workflow pages load data from church-scoped endpoints for the selected church.
The selected church is persisted in API user state and is rehydrated on sign-in and token refresh.

## Environment

Copy `apps/api/.env.example` to `.env` in `apps/api` and adjust values as needed.

For web-to-api integration, optionally set `VITE_API_BASE_URL` in `apps/web/.env`.

Example:

```bash
VITE_API_BASE_URL=http://localhost:3000
```

For API auth, set these in `apps/api/.env`:

```bash
JWT_SECRET=churchos-dev-secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=churchos-dev-refresh-secret
JWT_REFRESH_EXPIRES_IN=7d
```

## Demo Auth Accounts

Use these with `POST /auth/login` in local development:

1. `admin@churchos.dev` / `password123` (memberships include `owner` and `admin`)
2. `operator@churchos.dev` / `password123` (membership role: `coordinator`)
3. `viewer@churchos.dev` / `password123` (membership role: `leader`)

## Tests

API unit tests:

```bash
npm run test:api
```

API e2e tests:

```bash
npm run test:api:e2e
```

## Next Slice

Build data-backed frontend integration for these pages:

1. Persist selected church preference server-side and hydrate it during sign-in
2. Add church-scoped teams, tasks, and assignments endpoints
3. Add pagination/filtering conventions for church-scoped list endpoints
4. Add audit logging hooks for auth and workflow mutations
5. Add web route tests for membership-aware access and loading states
