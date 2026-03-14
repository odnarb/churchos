# churchOS Backlog

## Purpose

This is the current execution backlog from the present build state, not from the original empty-doc phase.

## Priority 1: Durable Auth

- move backend sessions out of in-memory storage
- keep role-aware route enforcement on the backend
- decide whether demo auth remains seeded or moves to a real provider next

## Priority 2: Regression Coverage

- add backend coverage for auth/session routes
- add backend coverage for events, assignments, tasks, and notifications
- add web smoke coverage for sign-in and core operator flows

## Priority 3: Demo Polish

- make API-vs-demo fallback states obvious outside the notification flow
- tighten dashboard prioritization for what needs action now
- polish empty and error states across operator pages
- improve volunteer-facing response page copy and trust cues

## Priority 4: Validation Readiness

- start real validation conversations with churches using the built workflow
- log every outreach and demo result in the tracker
- refine the demo script after the first 3 live conversations

## Explicitly Deferred

- GCP deployment
- production identity provider
- full production Firestore schema redesign
- mobile app work

## Exit Criteria For The Next Push

- backend sessions survive API restart or are replaced with a real auth path
- core workflows have automated regression coverage
- demo fallback states are visible enough that an operator can tell when the backend is unavailable
- the product is ready for serious live demos and validation calls
