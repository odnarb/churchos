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
- operator dashboard prototype in `apps/web`
- mock Express API in `apps/api`
- shared domain types in `packages/shared`

## Docs

- `docs/README.md`
- `docs/CHURCHOS-V0.md`
- `docs/CHURCHOS-LANDING-PAGE.md`
- `docs/CHURCHOS-VALIDATION-PLAN.md`

## Next Run Path

Once dependencies are installed:

- `npm run dev:api`
- `npm run dev:web`

The web app will use demo data by default and will switch to the mock API when `http://localhost:4000` is available.
