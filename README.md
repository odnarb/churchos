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

- `docs/product/CHURCHOS-V0.md`
- `docs/product/ROADMAP.md`
- `docs/product/CHURCHOS-BACKLOG.md`
- `docs/product/DECISIONS.md`
- `docs/architecture/ARCHITECTURE.md`
- `docs/architecture/API-CONTRACT.md`

## Docs

Docs are organized by decision type:

- `docs/product/`: product scope, MVP flows, roadmap, backlog, decisions, and validation.
- `docs/architecture/`: system shape, API contract, auth model, kernel, visibility, safeguarding, plugin SDK, first plugin, and marketplace direction.
- `docs/research/`: external product and market analysis that informs decisions but does not define current scope by itself.
- `docs/archive/`: raw or unprocessed historical notes.
- `docs/STATUS.md`: current build state, recent milestones, known gaps, and the recommended next move.

For product and implementation work, read in this order:

1. `docs/product/CHURCHOS-V0.md`
2. `docs/product/CHURCHOS-MVP-FLOWS.md`
3. `docs/product/ROADMAP.md`
4. `docs/product/CHURCHOS-BACKLOG.md`
5. `docs/product/DECISIONS.md`
6. `docs/product/VALIDATION.md`
7. `docs/product/DEMO-SCRIPT.md`
8. `docs/architecture/ARCHITECTURE.md`
9. `docs/architecture/API-CONTRACT.md`
10. `docs/architecture/AUTH-MODEL.md`
11. `docs/STATUS.md`

For platform-extension work, also read:

1. `docs/architecture/KERNEL.md`
2. `docs/architecture/VISIBILITY.md`
3. `docs/architecture/SAFEGUARDING.md`
4. `docs/architecture/PLUGIN-SDK.md`
5. `docs/architecture/SERMON-CONTENT-PIPELINE.md`
6. `docs/architecture/MARKETPLACE.md`

Canonical hierarchy for overlapping concepts:

1. `docs/architecture/KERNEL.md`: permanent platform responsibilities.
2. `docs/architecture/VISIBILITY.md`: record visibility and sensitive-data exposure rules.
3. `docs/architecture/AUTH-MODEL.md`: current auth and role posture.
4. `docs/architecture/PLUGIN-SDK.md`: how plugins consume kernel, auth, permission, visibility, storage, and event primitives.
5. `docs/architecture/MARKETPLACE.md`: later distribution and governance.

When docs overlap, the lower-level document should defer to the higher-level source of truth instead of redefining it.

Documentation rules:

- Keep canonical product decisions in `docs/product/`.
- Keep technical contracts and target architecture in `docs/architecture/`.
- Move outdated exploratory material into `docs/archive/` instead of deleting useful context.
- Do not let research notes expand the active product scope unless the product and architecture docs are updated deliberately.
- Update `docs/STATUS.md` when implementation state or the recommended next step changes.

The purpose of these docs is to keep `churchOS` narrow, useful, and testable. If the product starts turning into a vague church super-app, the docs need to push back.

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
