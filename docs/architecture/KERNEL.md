# KERNEL.md

# ChurchOS Kernel Specification

## Purpose

Define the permanent core of ChurchOS.

The kernel must remain small, stable, and portable.

Everything not explicitly defined as kernel functionality should be implemented as a plugin.

---

## Design Goals

- Keep the core small
- Avoid monolith growth
- Support self-hosted and managed deployments
- Support future database replacement
- Support future language replacement
- Preserve data portability
- Enable a healthy plugin ecosystem

---

## Kernel Responsibilities

The kernel owns:

### Identity

- users
- authentication
- sessions
- church membership
- church tenancy

### Permissions

- roles
- scopes
- resource access
- plugin permission registration

### Storage Abstraction

Kernel defines repository contracts.

Examples:

- PersonRepository
- EventRepository
- CareRepository

The kernel does not require Firestore.

### Event Bus

All domain activity flows through events.

Examples:

- person.created
- person.updated
- event.created
- volunteer.confirmed
- care.completed

Plugins subscribe to events.

### Plugin Runtime

Responsible for:

- discovery
- installation
- enable/disable
- upgrades
- dependency validation

### Configuration

- runtime settings
- feature flags
- environment management

### Audit Trail

Minimum audit support:

- sign in
- sign out
- permission changes
- sensitive record access
- plugin actions

---

# Runtime Modes

## Local Mode

Designed for:

- tiny churches
- development
- offline operation

Storage:

- JSON files

Command:

churchos start

---

## Church Server Mode

Designed for:

- self-hosted churches

Storage:

- SQLite

Command:

docker compose up

---

## Cloud Mode

Designed for:

- hosted ChurchOS

Storage:

- Firestore initially

Infrastructure:

- Cloud Run
- Cloud Storage
- Firestore

Infrastructure should be provisioned through Terraform.

---

# Plugin Lifecycle

Plugins move through:

- Install
- Enable
- Upgrade
- Disable
- Remove

Each plugin should declare:

- metadata
- permissions
- routes
- migrations
- navigation
- event subscriptions

Example:

```ts
export default definePlugin({
  id: "care",
  version: "1.0.0"
})
```

---

# Visibility Model

The kernel owns the canonical visibility model.

See `VISIBILITY.md`.

Every sensitive object must declare visibility, and the kernel must enforce
visibility before records are returned to core modules, plugins, exports,
activity feeds, or event subscribers.

---

# Marketplace Governance

Marketplace governance is Phase 4 planning. It should not drive current v0
validation or the NestJS domain split.

Plugin stages:

Experimental
↓
Community
↓
Official
↓
Core Candidate

Core should remain extremely selective.

---

# Data Ownership

Churches own all data.

Requirements:

- export anytime
- import anytime
- no vendor lock-in
- documented formats

---

# Non-Negotiable Rule

The kernel should stay small enough that a new contributor can understand it in a weekend.
