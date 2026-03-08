# churchOS Architecture

## Purpose

Define the first technical shape of the `churchOS` repository so implementation starts with deliberate boundaries instead of ad hoc folders.

## Repository Shape

- `apps/web`: React + TypeScript + MUI operator portal
- `apps/api`: Express + TypeScript backend APIs
- `packages/shared`: shared types and schemas when truly needed
- `docs`: product, validation, and architecture documents

## Architecture Principles

- web-first, mobile later
- multi-tenant by church from the beginning
- role-based permissions early, even if simple
- logs and auditability matter because church operations are trust-sensitive
- prefer boring, legible architecture over cleverness

## Initial Stack

Frontend:

- React
- TypeScript
- MUI

Backend:

- Express
- TypeScript

Data:

- Firestore for early multi-tenant document workflows

Testing:

- Jest for service and unit testing
- Cypress later for workflow-level browser tests

## Initial Domain Areas

- auth
- church workspace
- teams and ministries
- events
- serving assignments
- follow-up tasks
- notifications

## Multi-Tenant Model

The church is the tenant boundary.

Every core record should belong to a church:

- church
- user membership
- team
- event
- assignment
- task
- notification

This should be enforced in both data access and API authorization.

## Permission Model

Early roles:

- owner
- admin
- leader
- coordinator

This is enough to start.
Do not invent a giant permission matrix before usage proves it is needed.

## Logging Requirements

At minimum, the system should eventually log:

- sign-in and auth events
- major schedule changes
- assignment changes
- task creation and completion
- permission-sensitive actions

## API Shape

The first API surface should follow the product wedge:

- `/churches/:churchId/events`
- `/churches/:churchId/assignments`
- `/churches/:churchId/tasks`
- `/churches/:churchId/teams`

This can be refined later.
What matters now is wedge alignment, not naming perfection.

## Frontend Shape

The web app should be organized around the operator workflows:

- dashboard
- calendar
- event detail
- serving plan
- follow-up queue

This should not turn into a generic page dump with no domain center.

## Build Sequence

1. dashboard shell
2. event calendar and detail flow
3. serving plan workflow
4. follow-up task workflow
5. notifications and polish

## Current Recommendation

Do not install the entire stack until validation is strong enough to justify implementation.
But keep the repository shape ready so moving from docs to code is frictionless.
