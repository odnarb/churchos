# churchOS Docs

This folder holds the initial product and validation docs for `churchOS`.

## Reading Order

1. `CHURCHOS-V0.md`
2. `CHURCHOS-LANDING-PAGE.md`
3. `CHURCHOS-VALIDATION-PLAN.md`
4. `CHURCHOS-INTERVIEW-GUIDE.md`
5. `CHURCHOS-OUTREACH.md`
6. `CHURCHOS-MVP-FLOWS.md`
7. `CHURCHOS-BACKLOG.md`
8. `ARCHITECTURE.md`
9. `WEB-ROUTES.md`
10. `AUTH-MODEL.md`
11. `API-CONTRACT.md`
12. `LOCAL-FIRESTORE.md`
13. `PUBLIC-DEV-URL.md`
14. `STATUS.md`
15. `CHURCHOS-14-DAY-PLAN.md`
16. `DEMO-SCRIPT.md`
17. `OUTREACH-TRACKER.csv`
18. `OUTREACH-TRACKER-GUIDE.md`

## Current Sprint Note

The current sprint has shifted from feature expansion to architecture alignment.
The updated v0 doc makes pastoral care, people visibility, families, groups lite, and contextual follow-up part of the core product center.
The backend now runs on NestJS, and the technical docs steer new work toward domain modules instead of a broad workflow controller.

Already covered in the prototype:

- notification preview and test-send confidence
- durable local operator sessions
- backend route coverage for the main weekly-coordination flows plus key bad-reference/sendability edges
- web smoke coverage for session gating plus degraded-state warning behavior on dashboard, calendar, tasks, and serving

The next pass should be a NestJS domain split, not feature sprawl.

## Intent

The purpose of these docs is to keep `churchOS` narrow, useful, and testable.
If the product starts turning into a vague church super-app, the docs need to push back.
