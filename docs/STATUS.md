# churchOS Status

## Purpose

Capture the current build state so progress is visible in-repo and the next move is obvious.

## Current Build State

`churchOS` is now a strong local-demo prototype for church operations.

Inventory refresh on 2026-03-14:

- the weekly coordination wedge is already prototyped end to end
- auth and persistence are now credible enough for local demos, but still demo-grade
- notification preparation, preview, test-send, and send exists, but delivery is still mock-only
- backend regression coverage now exists for notification execution and session persistence behavior

Implemented:

- landing page and early-access flow
- operator dashboard and route shell
- calendar, event detail, serving plan, tasks, activity, people, and teams views
- event creation and editing
- assignment creation, updates, and response recording
- public volunteer response page for assignment confirmations and declines
- task creation and editing
- notification draft queue, draft editing, preview, test-send, send execution log, and channel-specific payloads
- local Firestore-backed persistence option for demos
- backend-backed demo auth with HTTP-only cookie sessions and protected operator API routes
- durable local session persistence across API restart in the selected runtime mode
- initial backend regression coverage for notification execution and session persistence behavior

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

## What Still Blocks A Credible V0 Demo

- broader regression coverage across auth and the core weekly-coordination flows
- tighter API-vs-demo fallback behavior outside the auth and notification flows
- stronger dashboard prioritization and operator polish
- deploy strategy only after validation and auth hardening

## Recommended Next Step

Widen regression coverage across auth, events, assignments, tasks, and the operator shell.

Why:

- the operator can now prepare, preview, test-send, and send reminders with clearer audit output
- local auth now survives restart, so the next trust gap is proving the rest of the wedge behaves as expected
- the repo finally has a real automated test foothold, so it is time to expand it across the main weekly-coordination flows
- the weekly coordination wedge is already present, so trust hardening matters more than new breadth
