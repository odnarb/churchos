# ARCHITECTURE-ADDENDUM.md

# Recommended Updates To Existing Architecture

## Introduce Repository Contracts

Avoid direct Firestore coupling.

Target:

- Firestore Provider
- JSON Provider
- SQLite Provider
- Postgres Provider

All behind repository interfaces.

---

## Add Event Bus

Core emits domain events.

Plugins react.

This prevents cross-plugin coupling.

---

## Runtime Compatibility

All runtime modes should expose the same API surface.

Local
Docker
Hosted

Should behave consistently.

---

## Future Terraform Standard

Cloud deployments should be defined as code.

Infrastructure should be reproducible through Terraform.

Targets:

- Cloud Run
- Firestore
- Cloud Storage
- IAM
- Scheduler
- Pub/Sub

---

## Long-Term Goal

ChurchOS becomes:

- Portable
- Extensible
- Self-hostable
- Community-owned infrastructure
