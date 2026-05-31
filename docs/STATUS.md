# churchOS Status

## Purpose

Capture the current build state so progress is visible in-repo and the next move is obvious.

## Current Build State

`churchOS` is now validation-ready for local church-operations demos.

Architecture pivot on 2026-04-28:

- the updated v0 doc broadens the core from weekly coordination alone to ministry operations plus pastoral care coordination
- the backend has been ported from Express routes to a NestJS application in `apps/api`
- current Nest modules cover auth, church-scoped v0 workflows, people, families, groups lite, serving, care actions, contextual comments, notifications, activity, public assignment responses, early access, and health
- people, families, groups lite, care actions, contextual comments, and activity are now first-class backend domains
- the broad church workflow controller has been split into domain modules with repository/service/controller boundaries

Inventory refresh on 2026-03-14:

- the weekly coordination wedge is already prototyped end to end
- auth and persistence are now credible enough for local demos, but still demo-grade
- notification preparation, preview, test-send, and send exists, but delivery is still mock-only
- Nest backend regression coverage now exists for auth/session routes plus the core event, assignment, task, and notification flows, including bad-reference and sendability edges
- web smoke coverage now exists for operator session gating plus dashboard, calendar, event detail, tasks, serving, people, teams, activity, and public volunteer response trust cues

Implemented:

- landing page and early-access flow
- operator dashboard and route shell
- calendar, event detail, serving plan, tasks, activity, people, and teams views
- event creation and editing
- assignment creation, updates, and response recording
- public volunteer response page for assignment confirmations and declines
- task creation and editing
- families, groups lite, and contextual comments in the API surface
- notification draft queue, draft editing, preview, test-send, send execution log, and channel-specific payloads
- local Firestore-backed persistence option for demos
- backend-backed demo auth with HTTP-only cookie sessions and protected operator API routes
- durable local session persistence across API restart in the selected runtime mode
- backend route coverage for auth/session, event create/update, assignment create/update/respond, task create/update, families, groups lite, contextual comments, care-action aliases, serving aliases, and notification draft update/test-send/send
- backend edge-case coverage for invalid sign-in payloads, wrong church IDs, bad resource references, non-sendable notification transitions, and unrespondable assignments
- visible fallback warnings on the dashboard, calendar, event detail, tasks, serving, people, teams, and activity operator pages
- web smoke tests for App session gating, degraded-state warnings, and public volunteer response trust cues
- repeatable demo script in `docs/product/DEMO-SCRIPT.md`
- validation tracker in `docs/product/VALIDATION.md`

## Current Auth Posture

- seeded demo accounts still provide identity
- auth now lives on the backend, not in browser local storage
- operator sessions persist in the selected local runtime mode
- the web now requires a real backend session instead of fabricating one on API failure

This is acceptable for local demos, but not for production or long-lived shared environments.

## Current Data Posture

Local-only runtime modes:

- mock JSON persistence
- Firestore-backed runtime snapshot persistence

Not in scope yet:

- production deployment
- durable production Firestore modeling
- external identity provider

## Latest Major Milestones

- `adfd4cd` channel-specific notification delivery
- `5e53e6e` notification draft editor
- `c2e4707` local Firestore persistence
- `5d0dad1` backend demo auth sessions
- `802a55d` notification confidence hardening
- `bad56a3` durable local auth flow
- `766a36b` route coverage and fallback warning
- `cb344e1` web smoke coverage

## What Still Blocks Hosted Pilot Readiness

- production identity provider
- production deployment strategy
- durable production Firestore modeling and indexes
- stronger audit posture for real pastoral or restricted data
- validation evidence from real church conversations

## Recommended Next Step

Use the Phase 2 demo script for real validation conversations, then update the backlog from evidence rather than adding broad ChMS surface area.

Why:

- Phases 0-2 are complete for local validation demos
- the NestJS domain split is in place
- local degraded-state behavior is visible across the main operator surfaces
- the validation tracker and demo script exist
- production hardening should wait for real validation signal
