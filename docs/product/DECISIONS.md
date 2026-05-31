# churchOS Decisions

## Purpose

Record durable product and architecture decisions so future work can understand
why the project took its current shape.

These are lightweight ADRs. Add a new entry when a decision changes direction,
sets a constraint, or prevents recurring debate.

## ADR-001: Firestore First

Decision: use Firestore as the first hosted persistence target.

Why:

- fastest path to validation
- good fit for early multi-tenant document workflows
- lets the team delay heavier relational modeling until the product wedge is
  validated

Implications:

- keep Firestore details behind repository contracts
- do not design the domain around Firestore-only assumptions
- revisit SQLite and Postgres providers when self-hosting and larger hosted
  deployments become active work

## ADR-002: Plugin-First Architecture

Decision: keep the kernel small and move optional expansion toward plugin
surfaces.

Why:

- avoid a Rock RMS-style monolith
- protect the core v0 wedge from broad feature sprawl
- make self-hosting and community extension more realistic

Implications:

- define kernel boundaries deliberately
- use domain events for extension points
- resist adding marketplace-sized features directly to core unless they are
  essential to the validated product center

## ADR-003: NestJS

Decision: use NestJS for the backend application.

Why:

- contributor familiarity
- clear module, controller, service, guard, and DTO patterns
- good fit for explicit domain boundaries and testable workflow services

Implications:

- backend work should move into domain modules instead of broad controllers
- request validation should live at DTO boundaries
- tenant, session, and role checks should be handled through Nest guards,
  decorators, and service-level invariants

## ADR-004: Sermon Content Pipeline As First Plugin

Decision: use the Sermon Content Pipeline as the first proof plugin for the
plugin architecture.

Why:

- demonstrates marketplace, jobs, AI, events, storage, and exports in one
  focused plugin
- proves the plugin architecture without starting with the most sensitive
  pastoral or safeguarding records
- creates a clear example for future first-party and community plugins

Implications:

- plugin and marketplace work remains Phase 4 planning until the v0 wedge is
  validated
- the plugin should install, run, export data, and disable without custom core
  code
- generated sermon outputs should require human review before becoming public
