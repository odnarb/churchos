# churchOS Backlog

## Purpose

This is the current execution backlog from the present build state, not from the original empty-doc phase.

## Priority 1: Notification Confidence

- add preview flow for prepared reminders
- add test-send path for email and SMS adapters
- make execution logs clearer about exactly what content went out

## Priority 2: Durable Auth

- move backend sessions out of in-memory storage
- keep role-aware route enforcement on the backend
- decide whether demo auth remains seeded or moves to a real provider next

## Priority 3: Demo Polish

- tighten dashboard prioritization for what needs action now
- polish empty and error states across operator pages
- improve volunteer-facing response page copy and trust cues

## Priority 4: Tests

- add backend coverage for auth/session routes
- add backend coverage for events, assignments, tasks, and notifications
- add web smoke coverage for sign-in and core operator flows

## Priority 5: Validation Readiness

- start real validation conversations with churches using the built workflow
- log every outreach and demo result in the tracker
- refine the demo script after the first 3 live conversations

## Explicitly Deferred

- GCP deployment
- production identity provider
- full production Firestore schema redesign
- mobile app work

## Exit Criteria For The Next Push

- operator can preview or test-send reminders before live send
- backend sessions survive API restart or are replaced with a real auth path
- core workflows have automated regression coverage
- the product is ready for serious live demos and validation calls
