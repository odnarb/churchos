# churchOS Safeguarding Strategy

## Purpose

Define the early strategy for safeguarding-related records and workflows.

Safeguarding is not part of the current v0 wedge, but the architecture must not
make it difficult or unsafe to add later. This document exists because pastoral
feedback repeatedly raised child safety, incident handling, and restricted
visibility concerns.

## Positioning

Safeguarding should start as a future plugin, not as broad core functionality.

Core must provide the primitives:

- identity
- tenant isolation
- role and permission checks
- visibility enforcement
- audit trail
- event bus
- storage contracts

The safeguarding plugin should own the domain workflow:

- safeguarding concerns
- child safety records
- incident reports
- investigation records
- restricted follow-up tasks
- mandated reporter workflow support
- retention rules

## Default Visibility

Safeguarding records default to `restricted`.

This applies to:

- child safety concerns
- incident reports
- investigation records
- background-check exceptions
- restricted follow-up notes

Restricted records must not leak through dashboards, counts, search results,
activity feeds, exports, or plugin event payloads.

## Required Controls

Before real safeguarding data is stored, ChurchOS needs:

- server-side visibility checks
- explicit restricted-record permissions
- audit records for sensitive access
- audit records for visibility changes
- export controls
- retention policy
- incident deletion policy
- emergency access policy
- clear distinction between pastoral notes and safeguarding records

## Plugin Review Requirements

A safeguarding plugin requires extra review before marketplace publication.

Review should cover:

- permission model
- visibility model
- audit behavior
- data retention
- export behavior
- third-party sharing
- notification behavior
- child-record handling
- operational failure modes

## Non-Goals For The V0 Wedge

- building a complete safeguarding case-management system
- storing real child safety records in the demo prototype
- modeling legal compliance for every jurisdiction
- replacing denominational or legal reporting processes

## Open Questions

- who can grant restricted access?
- how should emergency access work?
- how long should incident records be retained?
- how should churches export restricted records?
- what should be immutable once an incident is filed?
- how should mandated reporter workflows vary by jurisdiction?
