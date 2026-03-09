# churchOS Auth Model

## Purpose

Define the current prototype auth and authorization posture.

## Current State

- auth is frontend-local only
- sessions are stored in browser local storage
- operator access is seeded through demo accounts
- route gating is role-aware even though the backend is still mock-oriented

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

This is not production auth.
It is a prototype control layer so the operator portal behaves like a real multi-role product instead of a single unrestricted demo.

## Next Step

Move identity and authorization out of local storage and into a backend-backed session model once the mock workflows stabilize enough to justify it.
