# churchOS Backlog

## Purpose

This is the current execution backlog from the present build state, not from the original empty-doc phase.

## Priority 1: NestJS Domain Split

- split the broad church workflow controller into events, serving, teams, people, care/tasks, notifications, and activity modules
- keep current API behavior stable while moving methods into domain services
- introduce DTO classes once each module boundary is clear enough to justify them
- add families, groups lite, care actions, and contextual comments as first-class v0 modules

## Priority 2: Regression Coverage

- widen web smoke coverage beyond sign-in/session gating, dashboard, care/tasks, and serving

## Priority 3: Demo Polish

- make API-vs-demo fallback states obvious outside the dashboard, care/tasks, serving, and notification flow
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
- broad feature expansion before the NestJS domain split lands

## Exit Criteria For The Next Push

- core workflows have automated regression coverage
- demo fallback states are visible enough that an operator can tell when the backend is unavailable
- the NestJS domain split is in place for new API work
- the product is ready for serious live demos and validation calls
