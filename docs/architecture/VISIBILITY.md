# churchOS Visibility Model

## Purpose

Define how `churchOS` controls who can see sensitive records across core modules
and plugins.

Visibility is separate from authentication and permissions:

- authentication proves who the user is
- permissions define what actions the user may take
- visibility defines whether a specific record should be shown to that user in
  that context

This distinction matters more as `churchOS` handles pastoral notes, counseling,
prayer requests, safeguarding, child records, incident reports, and
investigations.

## Core Rule

Every sensitive object must declare visibility.

Visibility must be evaluated before returning records from APIs, event payloads,
exports, plugin views, search results, dashboards, and activity feeds.

## Visibility Levels

### public

Visible outside authenticated church membership.

Examples:

- public event
- sermon
- public ministry page

### team

Visible to the team, ministry, group, or event context that owns the record.

Examples:

- team-only serving note
- group prayer request
- event planning note
- ministry follow-up item

### leadership

Visible to users with leadership or coordination responsibility across the
relevant ministry, group, event, or care context.

Examples:

- serving gaps
- unresolved care follow-up
- repeated volunteer no-shows
- group member concern

### pastoral

Visible only to explicitly authorized pastoral or care leaders. Pastoral records
should not be inferred from dashboards, counts, search results, or activity
feeds unless the viewer is allowed to know the record exists.

Examples:

- pastoral note
- counseling note
- sensitive care action
- confidential prayer request

### restricted

Visible only to a tightly controlled set of authorized users, with strong audit
expectations.

Examples:

- safeguarding record
- child safety concern
- investigation record
- incident report
- background-check exception

## Required Behavior

- Tenant boundaries always apply before visibility checks.
- Visibility checks must happen server-side.
- Plugins must not bypass core visibility rules.
- Aggregations must not leak pastoral or restricted record existence.
- Exports must apply the same visibility rules as normal reads unless the export
  is an explicitly authorized administrative export.
- Event payloads should not include pastoral or restricted details unless the
  event is restricted to authorized handlers.
- Sensitive visibility changes must be audited.

## Sensitive Record Defaults

Default new sensitive record types to the narrowest reasonable visibility.

| Record Type | Default Visibility |
|---|---|
| Public event | public |
| Team serving note | team |
| Prayer request | team |
| Pastoral note | pastoral |
| Counseling note | pastoral |
| Child record | restricted |
| Safeguarding concern | restricted |
| Incident report | restricted |
| Investigation record | restricted |

## Plugin Requirements

Plugins must declare the visibility of records they create or expose.

Plugin manifests and storage contracts should make sensitive surfaces explicit,
especially for:

- giving
- counseling
- child check-in
- pastoral notes
- incident reporting
- investigations
- background checks

Plugins that handle `pastoral` or `restricted` records require extra review before
marketplace publication or core promotion.

## Open Design Questions

- how visibility interacts with family-level access
- whether some child records need a distinct visibility level
- how long restricted audit records should be retained
- whether pastoral notes can be delegated temporarily
- how to represent mandated reporter and safeguarding workflows

Until these questions are settled, default sensitive records to the narrowest
reasonable visibility.
