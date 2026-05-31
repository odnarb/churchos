# churchOS Docs

This folder holds the product, architecture, research, and historical notes for
`churchOS`. The docs are organized by decision type so readers can find the
right level of context without treating every note as equally authoritative.

## Organization

- `product/`: product scope, MVP flows, and execution backlog.
- `architecture/`: system shape, API contract, auth model, kernel, marketplace,
  and plugin SDK direction.
- `research/`: external product and market analysis that informs decisions but
  does not define current scope by itself.
- `archive/`: raw or unprocessed historical notes. These are useful context, not
  active guidance.
- `STATUS.md`: current build state, recent milestones, known gaps, and the
  recommended next move.

## Reading Order

For product and implementation work, read in this order:

1. `product/CHURCHOS-V0.md`
2. `product/CHURCHOS-MVP-FLOWS.md`
3. `product/ROADMAP.md`
4. `product/CHURCHOS-BACKLOG.md`
5. `product/DECISIONS.md`
6. `architecture/ARCHITECTURE.md`
7. `architecture/API-CONTRACT.md`
8. `architecture/AUTH-MODEL.md`
9. `STATUS.md`

For platform-extension work, also read:

1. `architecture/KERNEL.md`
2. `architecture/VISIBILITY.md`
3. `architecture/PLUGIN-SDK.md`
4. `architecture/MARKETPLACE.md`

For background context, use:

- `research/Rock-RMS-High-Level-Feature-Analysis.md`
- `archive/churchOS-idea-development-UNPROCESSED.md`
- `archive/churchOS-raw-thoughts-UNPROCESSED.md`

## Current Sprint Note

The current sprint has shifted from feature expansion to architecture alignment:

- the updated v0 doc makes pastoral care, people visibility, families, groups
  lite, and contextual follow-up part of the product center
- the backend now runs on NestJS
- new backend work should move toward domain modules instead of extending the
  broad workflow controller

Already covered in the prototype:

- notification preview and test-send confidence
- durable local operator sessions
- backend route coverage for the main weekly-coordination flows plus key bad-reference/sendability edges
- web smoke coverage for session gating plus degraded-state warning behavior on dashboard, calendar, tasks, and serving

The next pass should be a NestJS domain split, not feature sprawl.

## Documentation Rules

- Keep canonical product decisions in `product/`.
- Keep technical contracts and target architecture in `architecture/`.
- Move outdated exploratory material into `archive/` instead of deleting useful
  context.
- Do not let research notes expand the active product scope unless the product
  and architecture docs are updated deliberately.
- Update `STATUS.md` when implementation state or the recommended next step
  changes.

## Intent

The purpose of these docs is to keep `churchOS` narrow, useful, and testable.
If the product starts turning into a vague church super-app, the docs need to push back.
