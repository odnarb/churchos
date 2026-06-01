# churchOS Roadmap

## Purpose

Mark the major development phases for `churchOS` so product, architecture, and
validation work stay sequenced.

This roadmap is directional. The backlog owns the current execution slice.

## Phase 0: Local Prototype

Goal: prove the weekly coordination wedge can work end to end in a local demo.

Status: complete.

Includes:

- operator dashboard and route shell
- calendar, event detail, serving, care/tasks, people, teams, and activity views
- assignment creation, updates, confirmations, and declines
- notification drafts, preview, test-send, and send logs
- backend demo auth with HTTP-only cookie sessions
- local persistence options for demo data
- initial backend route coverage and web smoke coverage

Exit criteria:

- core demo flows are usable without hand-editing data
- degraded backend states are visible enough for local demos
- the prototype is credible enough to guide architecture hardening

## Phase 1: Architecture Alignment

Goal: convert the prototype into a maintainable NestJS domain architecture
before adding more product surface area.

Status: complete.

Includes:

- split the broad church workflow controller into domain modules
- introduce repository contracts at module boundaries
- keep current API behavior stable while moving logic
- make people, families, groups lite, care actions, contextual comments,
  notifications, and activity first-class domains
- widen regression coverage around the migrated workflows

Exit criteria:

- new API work has a clear module home
- tenant and role checks are enforced consistently at request and service
  boundaries
- core workflows have automated regression coverage
- the web app no longer depends on prototype-only behavior

## Phase 2: Validation-Ready V0

Goal: make `churchOS` ready for serious live demos and church validation
conversations.

Status: complete for local validation demos.

Includes:

- dashboard prioritization around what needs action now
- clearer empty, loading, error, and degraded-state handling
- polished volunteer-facing response flow
- repeatable demo data and demo script
- validation tracker for outreach, feedback, objections, and follow-up

Exit criteria:

- first live demos can run without engineering support
- feedback can be traced back to product decisions and backlog changes
- the team can tell whether the v0 wedge is worth hardening further

Evidence:

- `docs/product/DEMO-SCRIPT.md` provides the live-demo path.
- `docs/product/VALIDATION.md` captures discovery, objections, outcomes, and
  backlog impact.
- operator pages expose local-demo fallback warnings across dashboard, calendar,
  event detail, serving, care/tasks, people, teams, and activity.
- the public volunteer response page includes a trust cue before responding.
- the Figma dashboard design direction is applied across the app shell, loading
  states, People, public landing, and volunteer response surfaces.
- backend and web regression coverage protect the core demo and degraded-state
  behavior.

## Phase 3: Production Foundation

Goal: harden the validated wedge for hosted and long-lived use.

Status: started.

Includes:

- production identity provider
- production-ready Firestore data model and indexes
- stronger audit trail and operational logging
- deployment strategy and infrastructure-as-code plan
- secrets, environment management, backups, and observability
- tighter permission model based on validation feedback

Completed so far:

- persistent audit log repository for local JSON and Firestore runtime modes
- auth/session audit events for sign-in, sign-out, session checks, malformed payloads, invalid credentials, and missing sessions
- tenant-scoped, admin/owner-only audit-log read route
- regression coverage for audit writes and audit-log role enforcement

Exit criteria:

- a hosted pilot can run without relying on local demo assumptions
- operational risk is documented and actively managed
- tenant isolation, auth, and audit posture are credible for real church data

## Phase 4: Plugin And Marketplace Foundation

Goal: make extension possible without bloating core into a monolith.

Status: planned, not current work.

Includes:

- stable kernel boundaries
- plugin SDK contracts
- domain event bus for extension points
- marketplace packaging and discovery model
- Sermon Content Pipeline as the first proof plugin

Exit criteria:

- optional features can be built outside core
- plugins can react to core events without direct coupling
- the Sermon Content Pipeline proves jobs, AI, events, storage, exports, and
  marketplace packaging
- the kernel remains small enough to reason about and self-host

## Phase 5: Ecosystem Expansion

Goal: expand only after the product wedge, architecture, and extension model are
validated.

Possible directions:

- giving and finance integrations
- check-in and attendance
- richer group management
- communications and campaigns
- external ChMS imports or bridges
- mobile companion experiences

Exit criteria:

- expansion work follows validated demand
- core remains narrow
- new surfaces use plugin boundaries when they are not essential to the kernel
