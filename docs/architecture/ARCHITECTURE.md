# churchOS Architecture

## Purpose

Define the technical shape of `churchOS` so implementation follows the updated v0 product wedge: ministry operations plus pastoral care coordination.

These docs steer the build. When code disagrees with this document, treat the code as prototype residue unless the docs are intentionally updated.

## Target Repository Shape

- `apps/web`: React + TypeScript + MUI operator portal
- `apps/api`: NestJS + TypeScript backend application
- `packages/shared`: shared domain types, DTO schemas, and constants that are used by more than one app
- `docs`: product, validation, architecture, and operating documents

The old Express route implementation has been removed. New backend work should continue moving the NestJS app toward the domain-module shape below.

## Architecture Principles

- web-first, mobile later
- multi-tenant by church from the beginning
- role-based permissions early, even if simple
- people and care are first-class, not add-ons to scheduling
- logs and auditability matter because church operations are trust-sensitive
- prefer boring, legible NestJS modules over clever framework cleverness
- keep workflow APIs explicit until real usage proves a better abstraction

## Target Stack

Frontend:

- React
- TypeScript
- MUI

Backend:

- NestJS
- TypeScript
- controller/service/module boundaries
- DTO validation at request boundaries
- guards for session, tenant, and role checks

Data:

- Firestore for early multi-tenant document workflows
- repository/provider layer inside NestJS modules so storage can mature without leaking into controllers
- repository contracts that can support Firestore, local JSON, SQLite, and Postgres providers over time

Testing:

- Jest for NestJS unit and integration tests
- React Testing Library/Vitest for web tests
- Playwright or Cypress later for workflow-level browser tests

## Backend Project Shape

The NestJS app should be organized by domain modules, not by generic technical folders.

Recommended `apps/api/src` shape:

- `main.ts`: Nest bootstrap
- `app.module.ts`: root module composition
- `config/`: runtime configuration providers
- `common/`: shared guards, decorators, filters, pipes, interceptors, and errors
- `auth/`: session auth, demo identity, membership lookup, role guard support
- `churches/`: church workspace and membership context
- `people/`: people, families, profile notes, and ministry visibility
- `groups/`: lite group structure and group membership
- `events/`: calendar events and event ownership
- `serving/`: serving roles, assignments, confirmations, and gaps
- `care/`: care actions and follow-up queues
- `comments/`: contextual comments attached to events, care actions, assignments, and people
- `notifications/`: notification drafts, test sends, send executions, and channel payloads
- `activity/`: audit-friendly activity feed and derived recent updates
- `storage/`: Firestore and local mock storage providers
- `test-support/`: seed data and test app factories

Module rules:

- Controllers translate HTTP into validated DTOs and response shapes.
- Services own workflow logic and permission-sensitive state transitions.
- Repositories/providers own persistence details.
- Cross-module reads should go through exported services, not direct storage access.
- Tenant scoping must be applied before persistence calls whenever the request is church-scoped.

## Repository Contracts

Avoid direct Firestore coupling in controllers and workflow services.

Each domain module should depend on repository interfaces that express the
module's needs directly. Storage providers should implement those contracts
behind the module boundary.

Target providers:

- Firestore provider for early hosted and multi-tenant document workflows
- local JSON provider for simple demos and deterministic local development
- SQLite provider for lightweight self-hosted or single-node deployments
- Postgres provider for larger hosted or self-hosted deployments

Repository contracts should stay concrete enough that query behavior remains
legible. Do not hide storage differences behind a generic abstraction that makes
indexes, transactions, or tenant filtering hard to reason about.

## Domain Event Bus

Core modules should emit domain events for important state changes. Other core
modules and future plugins should react through event handlers instead of direct
cross-module or cross-plugin calls.

Examples:

- assignment created, updated, confirmed, or declined
- event scheduled, rescheduled, or canceled
- care action created, reassigned, completed, or reopened
- notification draft tested or sent
- person, family, group, or membership changed

The event bus should start simple and in-process. It can later move toward a
durable queue or Pub/Sub-backed transport if hosted deployments need stronger
delivery guarantees.

Event rules:

- emitted events must include `churchId` for tenant-scoped changes
- handlers must still enforce permissions and tenant boundaries where they read
  or write data
- plugin-facing events should use stable public payloads instead of leaking
  internal persistence shapes

## Initial Domain Areas

- auth and church membership
- church workspace
- people and families
- teams and ministries
- groups lite
- events
- serving plans and assignments
- care actions and follow-up
- contextual comments
- notifications
- activity and audit trail

## Multi-Tenant Model

The church is the tenant boundary.

Every core record should belong to a church:

- church
- membership
- person
- family
- team/ministry
- group
- event
- serving role
- assignment
- care action
- comment
- notification draft/execution
- activity entry

Tenant isolation should be enforced through:

- authenticated session membership
- `churchId` route parameter validation
- NestJS guards or decorators that resolve the current church context
- repository methods that require `churchId` explicitly for tenant-scoped reads and writes

## Permission Model

Early roles:

- `owner`
- `admin`
- `leader`
- `coordinator`

Keep this small. The first implementation should answer whether a user can operate within a church and whether they can administer teams/people, not model every possible church polity.

Expected early posture:

- owners/admins can manage workspace, teams, people, and all workflow objects
- leaders can manage events, serving plans, care actions, comments, and people visibility for their ministry context
- coordinators can manage assigned events, serving plans, care actions, and comments

## Logging Requirements

At minimum, the system should log:

- sign-in and sign-out events
- session-sensitive authorization failures
- people and family changes
- event schedule changes
- serving assignment changes and volunteer responses
- care action creation, reassignment, and completion
- notification test-send and send execution
- permission-sensitive administration actions

Activity feed entries can start as product-facing logs, but the backend should keep the door open for a stricter audit trail later.

## API Shape

The first API surface should follow the v0 wedge:

- `/churches/:churchId/dashboard`
- `/churches/:churchId/people`
- `/churches/:churchId/families`
- `/churches/:churchId/groups`
- `/churches/:churchId/teams`
- `/churches/:churchId/events`
- `/churches/:churchId/events/:eventId/serving`
- `/churches/:churchId/care-actions`
- `/churches/:churchId/comments`
- `/churches/:churchId/notifications`
- `/churches/:churchId/activity`

Public volunteer response routes can remain outside the tenant route tree, but they must resolve back to a tenant-scoped assignment before reading or writing anything.

All supported runtime modes should expose the same API surface. Local, Docker,
and hosted deployments may use different providers, but they should behave
consistently from the web app's perspective.

## Frontend Shape

The web app should be organized around operator workflows:

- dashboard
- calendar
- event detail
- serving plan
- people and family visibility
- care follow-up queue
- groups lite
- activity and notification context

This should not turn into a generic admin page dump. The navigation should reinforce the v0 question: what is happening this week, where are the gaps, and who needs care?

## Build Sequence

1. NestJS app shell with config, health check, test factory, and session guard
2. auth/session module parity with current prototype behavior
3. church membership and tenant-context guard
4. events and serving modules migrated behind existing web workflows
5. people/families and groups lite modules
6. care actions and contextual comments modules
7. notifications and activity modules
8. dashboard aggregation backed by the migrated modules
9. broader workflow smoke tests and demo polish

## Migration Guidance

The previous Express prototype is useful as behavior reference, not as the target architecture.

During the remaining module split:

- keep public API behavior stable for the current web app where practical
- move one workflow at a time into NestJS modules
- add tests at the module/service boundary before moving logic out of the broad church workflow controller
- keep shared types in `packages/shared` only when both web and API need them
- avoid introducing a database abstraction that hides Firestore so thoroughly that queries become hard to reason about
- introduce repository contracts while splitting modules, not as a detached rewrite
- emit domain events from migrated workflows once the owning service boundary is clear

## Runtime Compatibility

`churchOS` should support multiple runtime modes without changing product
behavior:

- local development
- Docker-based local or self-hosted deployment
- hosted cloud deployment

Runtime-specific configuration should select providers and infrastructure
bindings. It should not fork API routes, DTOs, permission behavior, or frontend
workflows.

## Infrastructure As Code

Hosted deployments should eventually be defined as code. Terraform is the target
standard for reproducible cloud infrastructure.

Expected managed resources:

- Cloud Run
- Firestore
- Cloud Storage
- IAM
- Scheduler
- Pub/Sub

Infrastructure work should wait until the product wedge and auth posture are
credible enough to justify hosted deployment, but the architecture should avoid
choices that make repeatable deployment difficult.

## Long-Term Architecture Goal

The long-term shape of `churchOS` is:

- portable
- extensible
- self-hostable
- community-owned infrastructure

The kernel should stay small, domain boundaries should stay clear, and optional
features should move toward plugin surfaces instead of bloating core.

## Current Recommendation

Make the next implementation pass a NestJS domain split before adding more product surface area.

The updated v0 doc widens the center of gravity from weekly coordination alone to weekly coordination plus pastoral care. The architecture should absorb that by creating strong module boundaries now, especially around people, families, groups, care actions, comments, and activity.
