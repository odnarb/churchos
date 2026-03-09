# churchOS

`churchOS` is a web-first operating portal for churches.

The first wedge is not "all church software."
It is weekly coordination:

- shared calendar
- serving plans
- follow-up tracking

This repository starts with product docs first so the build is driven by a real wedge instead of platform sprawl.

## Current State

- marketing landing page in `apps/web`
- operator portal with dashboard, calendar, events, serving, tasks, activity, people, and teams
- Express API in `apps/api` with mock or local Firestore persistence
- backend-backed demo auth with HTTP-only cookie sessions
- shared domain types in `packages/shared`

## Docs

- `docs/README.md`
- `docs/CHURCHOS-V0.md`
- `docs/CHURCHOS-LANDING-PAGE.md`
- `docs/CHURCHOS-VALIDATION-PLAN.md`
- `docs/LOCAL-FIRESTORE.md`
- `docs/STATUS.md`
- `docs/DEMO-SCRIPT.md`
- `docs/OUTREACH-TRACKER.csv`
- `docs/OUTREACH-TRACKER-GUIDE.md`

## Next Run Path

Once dependencies are installed:

- `npm run dev:api`
- `npm run dev:api:firestore`
- `npm run dev:web`

The web app will use demo data by default and will switch to the API when `http://localhost:4000` is available.

## Runtime Persistence

Available local modes:

- mock file persistence at `data/runtime/mock-db.json`
- Firestore-backed local persistence using `./k.json`

Deployment is still intentionally deferred.

## Current Auth

- sign in through the API at `/auth/sign-in`
- operator routes are protected by backend session middleware
- sessions are still in-memory for local demos, so restarting the API signs operators out
