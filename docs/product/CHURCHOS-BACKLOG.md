# churchOS Backlog

## Purpose

This is the current execution backlog from the present build state, not from the original empty-doc phase.

## Completed Through Phase 2

- broad church workflow controller split into domain modules
- API behavior preserved for existing web workflows
- families, groups lite, care actions, contextual comments, notifications, and activity exposed as first-class domains
- backend regression coverage widened around migrated workflows
- degraded-state warnings visible across main operator pages
- dashboard includes an operator-priority section for what needs action now
- volunteer response page has a clearer trust cue
- repeatable demo script and validation tracker exist

## Priority 1: Validation Conversations

- start real validation conversations with churches using the built workflow
- log every outreach and demo result in `VALIDATION.md`
- refine the demo script after the first 3 live conversations
- convert repeated objections into backlog items or ADR updates

## Priority 2: Pilot Readiness

- choose production identity provider
- define hosted deployment path
- harden audit posture before real pastoral or restricted data
- design production Firestore indexes and data retention posture

## Priority 3: Validation-Driven Polish

- polish only the flows that validation calls expose as confusing or risky
- improve empty/error states where real demos show friction
- expand web smoke coverage when new validation-critical workflows are added

## Explicitly Deferred

- GCP deployment
- production identity provider
- full production Firestore schema redesign
- mobile app work
- broad feature expansion before validation evidence

## Exit Criteria For The Next Push

- at least 3 validation conversations are logged
- repeated objections are summarized into decisions or backlog changes
- pilot-readiness risks are ranked by impact
- production hardening work is scoped from real validation signal
