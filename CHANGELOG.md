# Phase 0-2 Completion Changelog

## Purpose

Record what was completed to bring `churchOS` through Phase 0, Phase 1, and
Phase 2 of the roadmap for local validation demos.

This is a changelog-style summary. It does not replace the roadmap, backlog, or
status docs.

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
