# churchOS 14-Day Plan

## Purpose

Turn the current local-demo prototype into a validation-ready v0 slice without broadening the product.

This plan is now historical sprint context. The backend has since moved to NestJS; the next pass should follow the domain-module direction in `ARCHITECTURE.md` and `API-CONTRACT.md`.

## Current Truth

`churchOS` is already beyond the blank-slate phase.

What exists today:

- backend demo auth with HTTP-only cookie sessions
- protected operator routes
- event, assignment, task, team, and people flows
- notification draft editing, preview, test-send, and mock send execution
- public volunteer assignment response flow
- mock-file or local Firestore persistence
- an updated v0 direction that treats people, families, groups lite, care actions, and contextual follow-up as core product concerns

What is still weak:

- notification send is still a mock execution path
- automated coverage is still narrow relative to the full updated wedge
- the web silently falls back to demo data when the API is unavailable
- the API now runs on NestJS, with the old Express routes removed

## Recommendation

Do not start a new feature wedge.

The weekly coordination prototype already exists:

- shared calendar
- serving plans
- follow-up tracking

The updated v0 wedge adds a stronger care layer:

- people and family visibility
- groups lite
- care actions
- contextual comments

The next push should be **NestJS domain splitting plus care-model implementation** so future backend work has the right shape before the product surface grows.

## 14-Day Goal

At the end of the next push, Brandon should be able to run a serious church demo where:

- operators can sign in reliably
- dashboard, event, serving, and care/task flows work against the backend
- reminder content can be previewed before send
- reminder delivery can be test-sent without ambiguity
- the core flows are covered by basic automated regression tests

## Scope

### In

- notification preview flow
- notification test-send flow
- clearer execution log and delivery target visibility
- durable session storage for local demos
- backend smoke coverage for auth and core CRUD flows
- web smoke coverage for sign-in and main operator paths
- tighter API-vs-demo fallback behavior so failures are more obvious

### Out

- production deployment
- full identity provider integration
- real email/SMS provider integration for production
- giving, budgeting, or church-member social features
- mobile app work

## Execution Plan

### Days 1-3: Notification Confidence

Completed on 2026-03-14:

- added explicit preview state for prepared reminders
- added test-send action separate from full send
- made execution logs show exact channel, content summary, actor, destination, and tested-vs-sent state
- made the activity notification flow warn when it falls back to local demo data

### Days 4-6: Durable Local Auth

Completed on 2026-03-14:

- moved sessions out of the in-memory `Map`
- persisted sessions in the same local data mode used by the rest of the app
- kept the seeded demo account model for now
- tightened session loading and sign-out behavior so the web requires a real backend session

### Days 7-10: Regression Coverage

Completed on 2026-03-14:

- added backend tests for:
  - sign-in / sign-out / session fetch
  - event create/update
  - assignment create/update/respond
  - task create/update
  - notification draft update/test-send/send

Still remaining:

- add web smoke tests for:
  - activity notification draft edit/send path
  - tasks and serving update interactions
  - additional core operator routes beyond session gating and fallback visibility

### Days 11-14: Demo Polish

- started making API failure states obvious instead of quietly masking them
- tighten dashboard prioritization around gaps, overdue follow-up, and prepared reminders
- improve operator copy and trust cues on the volunteer response surface
- rehearse the existing demo script against the hardened flows

## Exit Criteria

- session survives API restart in local demo mode, or the replacement path is equally credible
- operator can preview and test-send a reminder before final send
- notification execution log is explicit enough for a live walkthrough
- automated coverage exists for the main auth and weekly coordination flows
- the NestJS foundation exists and the next backend pass has a clear domain-module path
- the product is ready for real church validation calls without apology-driven caveats

## Stop Line

Once the above is done, stop and run live validation.

Do not expand the wedge until there is real buyer/user feedback from church conversations.
