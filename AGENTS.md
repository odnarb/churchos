# ChurchOS Agent Instructions

## Purpose

This file tells AI coding agents how to work inside the ChurchOS repository.

The goal is consistency, not creativity.

When architecture docs and implementation disagree, prefer the documented architecture unless explicitly instructed otherwise.

---

# Product Mission

ChurchOS exists to help churches:

- coordinate weekly ministry operations
- reduce volunteer gaps
- make pastoral care visible
- prevent dropped follow-up

The product is not attempting to become a generic church ERP.

Always optimize for:

- clarity
- simplicity
- volunteer friendliness
- pastoral usefulness

---

# Architectural Priorities

Follow these documents in order:

1. KERNEL.md
2. VISIBILITY.md
3. ARCHITECTURE.md
4. API-CONTRACT.md
5. CHURCHOS-V0.md
6. ROADMAP.md
7. PLUGIN-SDK.md

If uncertainty exists:

- kernel wins over plugin concerns
- visibility wins over convenience
- architecture wins over implementation shortcuts

---

# Core Philosophy

ChurchOS is:

- plugin-first
- tenant-aware
- permission-aware
- visibility-aware
- self-hostable

ChurchOS is NOT:

- a monolith
- Firestore-dependent
- cloud-only

---

# Current Product Scope

Focus on ministry operations and care coordination.

- weekly planning
- events
- volunteer coordination
- people visibility
- pastoral follow-up
- care actions

Only expand into these areas when explicitly requested.

- giving
- accounting
- advanced CRM features
- website builders
- sermon hosting
- messaging platforms

---

# Repository Structure

apps/web
- React
- TypeScript
- MUI

apps/api
- NestJS
- TypeScript

packages/shared
- shared DTOs
- shared types
- shared constants

---

# Backend Rules

Use domain modules.

Preferred modules:

- auth
- churches
- people
- groups
- events
- serving
- care
- comments
- notifications
- activity

Avoid generic service buckets.

Avoid utility dumping grounds.

Controllers should:

- validate input
- call services
- return workflow-oriented responses

Services should:

- own business logic
- own state transitions

Repositories should:

- own persistence only

---

# Storage Rules

Never couple domain logic directly to Firestore.

All persistence should flow through repository contracts.

Supported runtime targets:

- JSON
- SQLite
- Firestore
- future providers

Storage portability is a core requirement.

---

# Multi-Tenant Rules

Church is the tenant boundary.

Every church-scoped record must include:

- churchId

Never create:

- global people queries
- cross-church joins
- cross-tenant searches

unless explicitly implementing a future network feature.

---

# Visibility Rules

Always follow VISIBILITY.md.

Visibility must be enforced server-side.

Levels:

- public
- team
- leadership
- pastoral
- restricted

Never leak restricted or pastoral records through:

- counts
- dashboards
- exports
- search
- activity feeds
- plugin events

---

# Permission Rules

Permissions answer:

"What may this user do?"

Visibility answers:

"Should this user know this exists?"

Do not treat these as the same thing.

---

# Event Bus Rules

Prefer domain events over direct coupling.

Examples:

- person.created
- person.updated
- event.created
- volunteer.confirmed
- care.completed

Plugins should subscribe to events rather than directly accessing other plugin data.

---

# Plugin Rules

Default answer:

Keep it a plugin.

Do not move functionality into core unless:

- broadly adopted
- essential to ChurchOS identity
- difficult to maintain externally

Plugins must:

- declare permissions
- declare storage
- declare routes
- declare events
- support export

---

# UI Rules

Optimize for:

- calm interfaces
- fast scanning
- obvious next actions

Avoid:

- dense admin screens
- enterprise dashboards
- excessive configuration surfaces

The UI should feel approachable to volunteers and pastors.

---

# Testing Expectations

Before major changes:

- add or update tests
- preserve existing API behavior
- preserve tenant isolation

Prefer:

- service tests
- workflow tests

over implementation-detail tests.

---

# Validation Mindset

The project is still validating its wedge.

When choosing between:

A) more features

or

B) better validation

prefer validation.

When choosing between:

A) abstraction

or

B) clarity

prefer clarity.

---

# Current Roadmap Phase

Phase 1:

Architecture Alignment

Priorities:

- NestJS domain split
- repository contracts
- regression coverage
- workflow stability

Avoid expanding product scope during this phase.

---

# Final Rule

ChurchOS should remain understandable by a new contributor within a weekend.

If a design increases complexity without clearly improving ministry outcomes, do not implement it.
