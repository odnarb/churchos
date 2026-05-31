# churchOS Auth Model

## Purpose

Define the current prototype auth and authorization posture.

## Current State

- auth is backend-session-based for operator routes
- operator sessions are issued by the API and stored in an HTTP-only cookie
- operator access is seeded through demo accounts
- route gating is role-aware in the web app
- `/churches/:churchId/*` now requires a valid operator session
- operator sessions are now persisted in the local runtime data mode, so restart no longer clears active sessions

## Seeded Demo Roles

- `admin`
  - full access to all current operator routes
- `leader`
  - access to calendar, events, serving, care actions, activity, groups, and people
  - no access to team administration
- `coordinator`
  - access to dashboard, calendar, events, serving, care actions, and activity
  - no access to people or team administration

## Seeded Demo Accounts

- `admin@gracecommunity.church` / `churchos-admin`
- `avery@gracecommunity.church` / `churchos-leader`
- `jordan@gracecommunity.church` / `churchos-coordinator`

## Intent

This is still not production auth.
It is a backend-backed prototype control layer so the operator portal behaves more like a real multi-role product instead of a single unrestricted demo with browser-local trust.

## Next Step

Keep the seeded demo accounts for now, but expand regression coverage around sign-in, sign-out, and session fetch so the local auth posture is trustworthy in demos.

As the NestJS pivot starts, move these checks into guards/decorators that can enforce both church membership and role access at the controller boundary.
