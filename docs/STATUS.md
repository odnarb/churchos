# churchOS Status

## Purpose

Capture the current build state so progress is visible in-repo and the next move is obvious.

## Current Build State

`churchOS` is now a strong local-demo prototype for church operations.

Inventory refresh on 2026-03-14:

- the weekly coordination wedge is already prototyped end to end
- auth and persistence are real enough for demos, but still demo-grade
- notification preparation/edit/send exists, but send is still mock-only
- there are no automated tests in the repo yet

Implemented:

- landing page and early-access flow
- operator dashboard and route shell
- calendar, event detail, serving plan, tasks, activity, people, and teams views
- event creation and editing
- assignment creation, updates, and response recording
- public volunteer response page for assignment confirmations and declines
- task creation and editing
- notification draft queue, draft editing, send execution log, and channel-specific email/SMS payloads
- local Firestore-backed persistence option for demos
- backend-backed demo auth with HTTP-only cookie sessions and protected operator API routes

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
- test-send and preview workflow for notifications
- stronger dashboard prioritization and operator polish
- automated tests around the main flows
- deploy strategy only after validation and auth hardening

## Recommended Next Step

Add notification preview and test-send flows, then harden local auth and regression coverage.

Why:

- the operator can now prepare, edit, and send reminders
- the next trust gap is seeing exactly what will go out before sending
- it improves demo quality immediately without forcing deployment work
- the weekly coordination wedge is already present, so confidence and validation readiness matter more than new breadth
