# PLUGIN-SDK.md

# ChurchOS Plugin SDK

## Purpose

Define how external features extend ChurchOS without bloating the kernel.

The Plugin SDK is the contract between:

- ChurchOS Core
- official plugins
- community plugins
- hosted marketplace plugins
- self-hosted/local installs

If this document stays clear, ChurchOS can grow like a platform instead of collapsing into a monolith.

---

## Plugin Philosophy

A ChurchOS plugin should be:

- installable
- removable when possible
- permission-aware
- tenant-aware
- data-portable
- event-driven
- documented
- safe by default

Plugins should not depend on hidden core behavior.

Plugins should not reach directly into another plugin's storage.

Plugins should communicate through:

- declared APIs
- repository contracts
- events
- permissions

---

## Plugin Manifest

Every plugin must include a manifest.

Example:

```ts
export default definePlugin({
  id: "sermon-content",
  name: "Sermon Content Pipeline",
  version: "1.0.0",
  description: "Turns sermons into transcripts, summaries, devotionals, blog posts, and publishing assets.",
  author: "ChurchOS",
  license: "MIT",
  category: "sermons",

  requires: {
    churchos: ">=1.0.0"
  },

  permissions: [
    "sermons.read",
    "sermons.write",
    "sermons.publish"
  ],

  routes: [
    {
      path: "/sermons",
      component: "SermonDashboard",
      nav: true,
      label: "Sermons"
    }
  ],

  events: {
    subscribesTo: [
      "sermon.uploaded",
      "transcript.completed"
    ],
    emits: [
      "sermon.summary.created",
      "sermon.clip.created"
    ]
  },

  storage: {
    collections: [
      "sermons",
      "sermon_outputs"
    ]
  }
})
```

---

## Required Manifest Fields

### id

Globally unique plugin identifier.

Example:

```text
sermon-content
care-followup
kids-checkin
```

### name

Human-readable name.

### version

Semantic version.

Example:

```text
1.0.0
```

### description

Short explanation of what the plugin does.

### author

Plugin maintainer or organization.

### category

Marketplace category.

Recommended categories:

- sermons
- care
- giving
- events
- groups
- check-in
- discipleship
- prayer
- missions
- communications
- reporting
- administration

---

## Optional Manifest Fields

- license
- homepage
- repository
- supportUrl
- screenshots
- pricing
- requiredPlugins
- incompatiblePlugins

---

## Plugin Lifecycle

Plugins move through these states:

```text
available
installed
enabled
disabled
upgrading
failed
removed
```

### Install

Downloads or registers plugin files.

### Enable

Activates:

- routes
- permissions
- event listeners
- navigation entries
- background jobs

### Disable

Stops the plugin from running without deleting data.

### Upgrade

Runs versioned migrations and compatibility checks.

### Remove

Removes plugin code.

Data deletion should require explicit confirmation.

---

## Marketplace Maturity Levels

Plugins may be classified as:

```text
experimental
community
official
core-candidate
```

### Experimental

New or unstable.

### Community

Maintained by external contributors.

### Official

Reviewed and supported by ChurchOS maintainers.

### Core Candidate

Broadly adopted and considered for promotion into ChurchOS core.

Core promotion should remain rare.

---

## Runtime Compatibility

Plugins must declare supported runtime modes.

```ts
runtime: {
  local: true,
  docker: true,
  hosted: true
}
```

Plugins may require services not available in every mode.

Example:

```ts
runtime: {
  local: false,
  docker: true,
  hosted: true
}
```

Reason:

```text
Requires background video processing.
```

---

## Storage Rules

Plugins must not directly assume Firestore.

Plugins must use ChurchOS storage contracts.

Supported storage providers may include:

- JSON
- SQLite
- Firestore
- future providers

Plugin storage should be defined through repository interfaces or registered collections.

Example:

```ts
storage: {
  collections: [
    "sermons",
    "sermon_outputs"
  ]
}
```

---

## Tenant Safety

Every plugin must be tenant-aware.

Every read and write must be scoped to a church.

Forbidden:

```ts
getAllPeople()
```

Required:

```ts
getPeopleForChurch(churchId)
```

Plugins must never cross church boundaries unless the church explicitly opts into a network/shared feature.

---

## Permission Model

Plugins must declare permissions.

Example:

```ts
permissions: [
  "care.read",
  "care.write",
  "care.assign",
  "care.view_private"
]
```

Permissions should be:

- explicit
- human-readable
- assignable to roles
- auditable

Plugins must not create hidden privileged behavior.

---

## Visibility Model

Plugin records must declare visibility.

Supported levels:

```text
public
member
leader
private
restricted
```

Examples:

| Record | Visibility |
|---|---|
| Sermon | public |
| Event | public or member |
| Prayer Request | member or private |
| Pastoral Note | private |
| Investigation Record | restricted |

---

## Event Bus

Plugins should communicate through the event bus.

Example emitted events:

```text
person.created
event.created
volunteer.confirmed
care.completed
sermon.uploaded
giving.received
```

Example subscription:

```ts
events: {
  subscribesTo: [
    "person.created"
  ]
}
```

Event handlers must be idempotent when possible.

---

## API Routes

Plugins may register API routes.

Example:

```ts
apiRoutes: [
  {
    method: "GET",
    path: "/churches/:churchId/sermons",
    handler: "listSermons",
    permission: "sermons.read"
  }
]
```

Rules:

- all church-scoped routes must include `churchId`
- all routes must declare permissions
- request bodies must be validated
- plugin APIs should be workflow-oriented, not generic CRUD by default

---

## UI Injection

Plugins may add UI to approved extension points.

Supported extension points:

- primary navigation
- dashboard cards
- person profile panels
- event detail panels
- care timeline
- settings page
- marketplace page

Example:

```ts
ui: {
  navigation: [
    {
      label: "Sermons",
      path: "/sermons",
      icon: "mic",
      permission: "sermons.read"
    }
  ],
  dashboardCards: [
    {
      component: "RecentSermonOutputs",
      permission: "sermons.read"
    }
  ]
}
```

Plugins should not override core screens unless explicitly allowed.

---

## Background Jobs

Plugins may register jobs.

Example:

```ts
jobs: [
  {
    id: "generate-sermon-summary",
    schedule: "on-demand",
    handler: "generateSummary"
  }
]
```

Supported job types:

- on-demand
- scheduled
- event-triggered

Hosted mode may run jobs through Cloud Scheduler, Pub/Sub, or worker services.

Local mode may run jobs inline or through a lightweight queue.

---

## Migrations

Plugins must provide versioned migrations when their data model changes.

Example:

```ts
migrations: [
  {
    version: "1.1.0",
    up: "addSermonSeriesField",
    down: "removeSermonSeriesField"
  }
]
```

Migration rules:

- must be tenant-safe
- must be repeat-safe where possible
- must log failures
- must not silently delete church data

---

## Import and Export

Every plugin that stores church data must support export.

At minimum:

- JSON export
- documented schema
- version number
- church-scoped export

Recommended:

- CSV export where practical
- import validation
- dry-run import mode

No plugin should trap a church's data.

---

## Security Requirements

Plugins must:

- declare permissions
- respect tenant boundaries
- validate input
- avoid storing secrets in plain text
- log sensitive changes
- follow visibility rules
- document third-party data sharing

Plugins that handle sensitive areas require extra review:

- giving
- counseling
- child check-in
- pastoral notes
- incident reporting
- investigations
- background checks

---

## Audit Requirements

Plugins should emit audit records for:

- permission changes
- sensitive data access
- record deletion
- export actions
- third-party sync actions
- failed authorization attempts

Example:

```text
audit.emit("care.private_note.viewed", {
  churchId,
  actorUserId,
  targetPersonId
})
```

---

## Third-Party Integrations

Plugins that connect to outside services must document:

- provider name
- data sent
- data received
- cost model
- authentication method
- failure behavior
- data retention concerns

Examples:

- payment processors
- email providers
- SMS providers
- AI providers
- transcription providers
- background check vendors

---

## Plugin Quality Checklist

Before marketplace approval, a plugin should have:

- clear manifest
- install instructions
- screenshots
- permission list
- export support
- basic tests
- tenant isolation tests
- upgrade path
- security notes
- support contact

---

## Recommended Plugin File Structure

```text
plugins/
  sermon-content/
    plugin.ts
    README.md
    routes/
    components/
    repositories/
    migrations/
    jobs/
    tests/
```

---

## Example Plugin Types

### Sermon Plugin

- upload sermon
- generate transcript
- create summary
- create clips
- publish outputs

### Care Plugin

- create care actions
- assign owners
- track completion
- link to people and families

### Check-In Plugin

- child check-in
- guardian labels
- secure pickup
- attendance records

### Giving Plugin

- donations
- pledges
- statements
- provider integration

### Missions Plugin

- missionary profiles
- prayer updates
- support tracking
- trip coordination

---

## Core Promotion Rules

A plugin should only be considered for core if it is:

- widely used
- stable
- essential to ChurchOS identity
- difficult to maintain as a separate plugin
- aligned with the kernel philosophy

Core promotion should be exceptional.

The default answer should be:

```text
Keep it a plugin.
```

---

## Anti-Patterns

Avoid:

- direct Firestore calls from plugin code
- hidden admin permissions
- cross-tenant data access
- unreviewed third-party data sharing
- plugins that cannot export their data
- plugins that require hosted mode without declaring it
- bloated plugins that try to do everything
- UI overrides that make ChurchOS feel inconsistent

---

## Final Rule

A plugin should make ChurchOS more capable without making the core harder to understand.