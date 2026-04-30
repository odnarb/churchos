# churchOS API

This app provides the backend APIs and service boundaries for `churchOS`.

## Role

The API handles or is the home for:

- authentication and authorization
- church, membership, team, and user management
- people and families
- groups lite
- events
- serving assignments
- care actions and follow-up workflows
- contextual comments
- notifications
- audit-friendly logging

## Design Bias

- NestJS + TypeScript
- domain modules with controller/service/provider boundaries
- DTO validation at request boundaries
- guards for session, tenant, and role checks
- clear multi-tenant separation by church
- simple APIs first, not premature microservices

## Migration Note

The old Express route implementation has been removed.
The current Nest app preserves the existing v0 API behavior while future work splits the broad `ChurchesController` surface into the domain modules described in `docs/ARCHITECTURE.md` and `docs/API-CONTRACT.md`.
