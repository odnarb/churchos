# churchOS API Contract

## Purpose

Define the first API surface that matches the v0 product wedge.

## Conventions

- all tenant-scoped resources are nested under `/churches/:churchId`
- responses should be shaped for operator workflows, not generic CRUD for its own sake
- auth and permission checks must enforce church boundaries

## Initial Endpoints

### Early Access

- `POST /early-access`
- `GET /early-access`

### Auth

- `GET /auth/session`
- `POST /auth/sign-in`
- `POST /auth/sign-out`

Sign-in body:

- `email`
- `password`

### Public Assignment Response

- `GET /public/assignments/:assignmentId`
- `POST /public/assignments/:assignmentId/respond`

Respond body:

- `response`
- `responderLabel`

### Events

- `GET /churches/:churchId/events`
- `POST /churches/:churchId/events`
- `GET /churches/:churchId/events/:eventId`
- `PATCH /churches/:churchId/events/:eventId`

Post body:

- `title`
- `teamId`
- `startsAt`
- `endsAt`
- `location`
- `notes`

Patch body:

- `title`
- `teamId`
- `startsAt`
- `endsAt`
- `location`
- `notes`

### Serving Assignments

- `GET /churches/:churchId/events/:eventId/assignments`
- `GET /churches/:churchId/assignment-responses`
- `POST /churches/:churchId/events/:eventId/assignments`
- `PATCH /churches/:churchId/events/:eventId/assignments/:assignmentId`
- `POST /churches/:churchId/events/:eventId/assignments/:assignmentId/respond`

Post body:

- `roleName`
- `status`
- `assigneeUserId`

Patch body:

- `status`
- `assigneeUserId`

Respond body:

- `response`
- `responderLabel`

### Tasks

- `GET /churches/:churchId/tasks`
- `POST /churches/:churchId/tasks`
- `PATCH /churches/:churchId/tasks/:taskId`

Post body:

- `title`
- `description`
- `eventId`
- `dueAt`

Patch body:

- `title`
- `description`
- `eventId`
- `dueAt`
- `status`

### Teams

- `GET /churches/:churchId/teams`
- `POST /churches/:churchId/teams`
- `PATCH /churches/:churchId/teams/:teamId`

Post body:

- `name`

Patch body:

- `name`

### People

- `GET /churches/:churchId/people`
- `POST /churches/:churchId/people`
- `PATCH /churches/:churchId/people/:personId`

Post body:

- `name`
- `email`
- `phone`
- `teamIds`

Patch body:

- `name`
- `email`
- `phone`
- `teamIds`

### Activity

- `GET /churches/:churchId/activity`

### Notification Drafts

- `GET /churches/:churchId/notification-drafts`
- `GET /churches/:churchId/notification-executions`
- `POST /churches/:churchId/notification-drafts`
- `PATCH /churches/:churchId/notification-drafts/:draftId`
- `POST /churches/:churchId/notification-drafts/:draftId/test-send`
- `POST /churches/:churchId/notification-drafts/:draftId/send`

Post body:

- `targetType`
- `targetId`
- `channel`
- `audienceLabel`
- `summary`
- `emailSubject`
- `emailBody`
- `smsText`
- `actionLabel`
- `actionUrl`

Patch body:

- `audienceLabel`
- `summary`
- `emailSubject`
- `emailBody`
- `smsText`
- `actionLabel`
- `actionUrl`

Send body:

- `actorLabel`

Test-send body:

- `actorLabel`

## First Resource Shapes

Early access lead:

- `id`
- `name`
- `churchName`
- `role`
- `email`
- `churchSizeRange`
- `biggestPain`
- `createdAt`
- `source`

Event:

- `id`
- `churchId`
- `teamId`
- `title`
- `startsAt`
- `endsAt`
- `location`
- `notes`
- `ownerUserId`

Assignment:

- `id`
- `churchId`
- `eventId`
- `roleName`
- `assigneeUserId`
- `status`

Task:

- `id`
- `churchId`
- `teamId`
- `eventId`
- `title`
- `description`
- `ownerUserId`
- `dueAt`
- `status`

Assignment response:

- `id`
- `churchId`
- `eventId`
- `assignmentId`
- `response`
- `responderLabel`
- `respondedAt`

Person:

- `id`
- `churchId`
- `name`
- `email`
- `phone`
- `teamIds`

Notification execution:

- `id`
- `churchId`
- `draftId`
- `targetType`
- `targetId`
- `channel`
- `audienceLabel`
- `summary`
- `emailSubject`
- `emailBody`
- `smsText`
- `actionLabel`
- `actionUrl`
- `actorLabel`
- `deliveryTarget`
- `status`
- `provider`
- `providerReference`
- `sentAt`

## Status Enums

Assignment status:

- `pending`
- `confirmed`
- `unfilled`

Task status:

- `open`
- `blocked`
- `done`

## Recommendation

Keep the first API explicit and boring.
The fastest way to lose clarity is to abstract before the first workflows work.
