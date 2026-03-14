# churchOS Status

## Purpose

Capture the current build state so progress is visible in-repo and the next move is obvious.

## Current Build State

`churchOS` is now a strong local-demo prototype for church operations.

Inventory refresh on 2026-03-14:

- the weekly coordination wedge is already prototyped end to end
- auth and persistence are real enough for demos, but still demo-grade
- notification preparation, preview, test-send, and send exists, but delivery is still mock-only
- backend regression coverage now exists for notification execution behavior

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
- initial backend regression coverage for notification test-send and send behavior

## Current Auth Posture

- seeded demo accounts still provide identity
- auth now lives on the backend, not in browser local storage
- operator sessions are stored in-memory on the API
- restarting the API clears active sessions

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

## What Still Blocks A Credible V0 Demo

- durable backend session storage or a real identity provider
- broader regression coverage across auth and the core weekly-coordination flows
- tighter API-vs-demo fallback behavior outside the notification flow
- stronger dashboard prioritization and operator polish
- deploy strategy only after validation and auth hardening

## Recommended Next Step

Harden local auth and widen regression coverage beyond the notification path.

Why:

- the operator can now prepare, preview, test-send, and send reminders with clearer audit output
- the next trust gap is session credibility and what happens after API restart
- the repo finally has a real automated test foothold, so it is time to expand it across auth and core flows
- the weekly coordination wedge is already present, so trust hardening matters more than new breadth
