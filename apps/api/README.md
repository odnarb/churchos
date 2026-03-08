# churchOS API

This app will provide the backend APIs and service boundaries for `churchOS`.

## Role

The API should eventually handle:

- authentication and authorization
- church, team, and user management
- events
- serving assignments
- follow-up tasks
- notifications
- audit-friendly logging

## Design Bias

- Express + TypeScript
- explicit validation at boundaries
- clear multi-tenant separation by church
- simple APIs first, not premature microservices
