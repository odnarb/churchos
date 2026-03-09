# churchOS Auth Model

## Purpose

Define the current prototype auth and authorization posture.

## Current State

- auth is backend-session-based for operator routes
- operator sessions are issued by the API and stored in an HTTP-only cookie
- operator access is seeded through demo accounts
- route gating is role-aware in the web app
- `/churches/:churchId/*` now requires a valid operator session
- session storage is currently in-memory on the API, so restart clears active sessions

## Seeded Demo Roles

- `admin`
  - full access to all current operator routes
- `leader`
  - access to calendar, events, serving, tasks, activity, and people
  - no access to team administration
- `coordinator`
  - access to dashboard, calendar, events, serving, tasks, and activity
  - no access to people or team administration

## Seeded Demo Accounts

- `admin@gracecommunity.church` / `churchos-admin`
- `avery@gracecommunity.church` / `churchos-leader`
- `jordan@gracecommunity.church` / `churchos-coordinator`

## Intent

This is still not production auth.
It is a backend-backed prototype control layer so the operator portal behaves more like a real multi-role product instead of a single unrestricted demo with browser-local trust.

## Next Step

Replace the seeded demo accounts and in-memory session store with a durable identity provider and backend role enforcement that survives API restarts.
