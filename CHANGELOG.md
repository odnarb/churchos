# churchOS Changelog

## Purpose

Record completed roadmap slices for `churchOS`.

This is a changelog-style summary. It does not replace the roadmap, backlog, or
status docs.

## Figma Design Direction Implementation

Completed:

- added a shared Figma-aligned app loading shell
- replaced route-specific loading fragments on dashboard, calendar, event detail,
  serving, care, people, families, groups, teams, activity, notifications, and
  session bootstrap states
- reworked People into a master/detail directory with search, profile context,
  team chips, care ownership, serving/activity rows, and inline profile editing
- aligned the public landing page and volunteer response page with the app
  palette, typography, spacing, radius, and surface treatments from the
  `figma-design` direction

Result:

- operator pages and subcomponents now share a more consistent application frame
- public/volunteer surfaces no longer visually diverge from the Figma dashboard
  direction
- existing backend-backed workflows and smoke tests continue to pass

## Phase 3: Production Foundation Started

Completed:

- added a persistent audit log module with repository/service/controller boundaries
- added mock JSON and Firestore runtime persistence for audit entries
- recorded auth/session events for:
  - sign-in success and failure
  - malformed sign-in payloads
  - session checks
  - missing sessions
  - sign-out success and missing-session sign-outs
- exposed `GET /churches/:churchId/audit-log`
- limited audit-log reads to `owner` and `admin` operator roles
- added backend route coverage for audit writes and role enforcement

Result:

- the first Phase 3 audit hardening slice is complete
- audit entries are tenant-scoped and do not store credential material
- broader production audit coverage is still needed for sensitive record access,
  permission changes, and plugin actions

## Phase 0: Local Prototype

Completed:

- operator dashboard and route shell
- calendar, event detail, serving plan, tasks, activity, people, and teams views
- assignment creation, update, confirmation, decline, and response recording
- public volunteer response page
- notification draft queue, editing, preview, test-send, send, and execution log
- backend-backed demo auth with HTTP-only cookie sessions
- mock JSON persistence and local Firestore-backed persistence option
- backend route coverage and web smoke coverage for the main demo flows

Result:

- the weekly coordination wedge is usable end to end in a local demo
- core demo flows do not require hand-editing data
- local fallback behavior is visible enough for demo use

## Phase 1: Architecture Alignment

Completed:

- removed the broad church workflow controller
- split church-scoped API behavior into NestJS domain modules:
  - activity
  - care
  - comments
  - events
  - groups
  - notifications
  - people
  - serving
  - teams
- added repository/service/controller boundaries for each migrated domain
- added a shared in-process domain event bus
- preserved existing API behavior used by the web app
- added first-class API support for:
  - families
  - groups lite
  - care-action aliases
  - contextual comments
  - serving aliases
- added shared domain types and request parsing for the new first-class records
- added backend regression coverage around the migrated boundaries

Result:

- new API work has a clear module home
- current routes remain stable
- core workflows have regression coverage
- Phase 1 architecture alignment is complete for the local validation stage

## Phase 2: Validation-Ready V0

Completed:

- added an operator-priority section to the dashboard
- added explicit degraded-state warnings across the remaining operator surfaces:
  - event detail
  - people
  - teams
- kept existing degraded-state warnings on:
  - dashboard
  - calendar
  - care/tasks
  - serving
  - activity
- improved the volunteer-facing response page with a trust cue before responding
- added web smoke tests for:
  - people degraded-state warning
  - teams degraded-state warning
  - event detail degraded-state warning
  - public volunteer response trust cue
- added a repeatable demo script:
  - `docs/product/DEMO-SCRIPT.md`
- expanded validation tracking:
  - decision impact
  - backlog impact
  - interview summary table

Result:

- first local validation demos can run from a repeatable script
- feedback can be recorded in a structured validation tracker
- the product is ready to learn from real church conversations before production hardening

## Verification

The completion pass was verified with:

- `npm run build:api`
- `npm run test:api`
- `npm run build:web`
- `npm run test:web`
- `git diff --check`

Passing counts at the time of this changelog:

- API tests: 15 passed
- Web tests: 15 passed

## Remaining Work After Phase 2

The next work should be validation-driven, not feature-sprawl-driven.

Known next areas:

- run real validation conversations
- log outcomes in `docs/product/VALIDATION.md`
- turn repeated objections into backlog items or ADR updates
- defer production identity, deployment, and production Firestore hardening until validation produces enough signal
