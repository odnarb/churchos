# churchOS API Contract

## Purpose

Define the first API surface that matches the updated v0 product wedge: weekly operations, volunteer coordination, people visibility, and pastoral follow-up.

This is the contract the NestJS backend should grow toward. The current Nest app preserves the existing v0 endpoint behavior while future work completes the domain-module split.

## Conventions

- all tenant-scoped resources are nested under `/churches/:churchId`
- public volunteer response routes stay outside the tenant tree but must resolve to tenant-scoped assignments internally
- controllers should expose workflow-oriented routes, not generic CRUD for its own sake
- request bodies should be validated through DTOs
- auth, role, and tenant checks must run before persistence access
- responses should be shaped for operator workflows

## NestJS Boundary Guidance

- `AuthModule`: session, sign-in, sign-out, current user
- `ChurchesModule`: church workspace and membership context
- `PeopleModule`: people, families, profile notes, and ministry visibility
- `GroupsModule`: groups lite
- `EventsModule`: calendar events and event detail
- `ServingModule`: serving roles, assignments, public responses
- `CareModule`: care actions and follow-up queue
- `CommentsModule`: contextual comments
- `NotificationsModule`: notification drafts and executions
- `ActivityModule`: recent activity and audit-friendly feed
- `AuditModule`: persistent operational audit log for auth, sensitive access,
  permission changes, and future plugin actions

## Initial Endpoints

### Health

- `GET /health`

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

### Dashboard

- `GET /churches/:churchId/dashboard`

Dashboard response should include:

- upcoming events
- volunteer gaps
- overdue care actions
- recent activity
- ministry/team snapshot

### Churches

- `GET /churches/:churchId`
- `GET /churches/:churchId/memberships`

### Audit Log

- `GET /churches/:churchId/audit-log`

Audit log reads require an authenticated `owner` or `admin` operator session.

Audit entry shape:

- `id`
- `churchId`
- `type`
- `outcome`
- `actorEmail`
- `actorPersonId`
- `actorRole`
- `reason`
- `createdAt`
- `metadata`

### Events

- `GET /churches/:churchId/events`
- `POST /churches/:churchId/events`
- `GET /churches/:churchId/events/:eventId`
- `PATCH /churches/:churchId/events/:eventId`

Post body:

- `title`
- `teamId`
- `groupId`
- `startsAt`
- `endsAt`
- `location`
- `notes`
- `ownerUserId`

Patch body:

- `title`
- `teamId`
- `groupId`
- `startsAt`
- `endsAt`
- `location`
- `notes`
- `ownerUserId`

### Serving

- `GET /churches/:churchId/events/:eventId/serving`
- `POST /churches/:churchId/events/:eventId/serving/assignments`
- `PATCH /churches/:churchId/events/:eventId/serving/assignments/:assignmentId`
- `POST /churches/:churchId/events/:eventId/serving/assignments/:assignmentId/respond`
- `GET /churches/:churchId/assignment-responses`

Assignment post body:

- `roleName`
- `status`
- `assigneePersonId`
- `assigneeUserId`

Assignment patch body:

- `roleName`
- `status`
- `assigneePersonId`
- `assigneeUserId`

Respond body:

- `response`
- `responderLabel`

### Care Actions

- `GET /churches/:churchId/care-actions`
- `POST /churches/:churchId/care-actions`
- `GET /churches/:churchId/care-actions/:careActionId`
- `PATCH /churches/:churchId/care-actions/:careActionId`

Post body:

- `title`
- `description`
- `personId`
- `familyId`
- `eventId`
- `teamId`
- `groupId`
- `ownerUserId`
- `dueAt`
- `status`

Patch body:

- `title`
- `description`
- `personId`
- `familyId`
- `eventId`
- `teamId`
- `groupId`
- `ownerUserId`
- `dueAt`
- `status`

### Teams And Ministries

- `GET /churches/:churchId/teams`
- `POST /churches/:churchId/teams`
- `PATCH /churches/:churchId/teams/:teamId`

Post body:

- `name`
- `description`
- `leaderUserId`

Patch body:

- `name`
- `description`
- `leaderUserId`

### People

- `GET /churches/:churchId/people`
- `POST /churches/:churchId/people`
- `GET /churches/:churchId/people/:personId`
- `PATCH /churches/:churchId/people/:personId`

Post body:

- `firstName`
- `lastName`
- `displayName`
- `email`
- `phone`
- `familyId`
- `teamIds`
- `groupIds`

Patch body:

- `firstName`
- `lastName`
- `displayName`
- `email`
- `phone`
- `familyId`
- `teamIds`
- `groupIds`

### Families

- `GET /churches/:churchId/families`
- `POST /churches/:churchId/families`
- `GET /churches/:churchId/families/:familyId`
- `PATCH /churches/:churchId/families/:familyId`

Post body:

- `displayName`
- `primaryPersonId`
- `memberPersonIds`

Patch body:

- `displayName`
- `primaryPersonId`
- `memberPersonIds`

### Groups

- `GET /churches/:churchId/groups`
- `POST /churches/:churchId/groups`
- `GET /churches/:churchId/groups/:groupId`
- `PATCH /churches/:churchId/groups/:groupId`

Post body:

- `name`
- `type`
- `leaderPersonIds`
- `memberPersonIds`
- `teamId`

Patch body:

- `name`
- `type`
- `leaderPersonIds`
- `memberPersonIds`
- `teamId`

### Contextual Comments

- `GET /churches/:churchId/comments`
- `POST /churches/:churchId/comments`
- `PATCH /churches/:churchId/comments/:commentId`

Query filters:

- `targetType`
- `targetId`

Post body:

- `targetType`
- `targetId`
- `body`

Patch body:

- `body`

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

Church:

- `id`
- `name`
- `timezone`
- `createdAt`

Membership:

- `id`
- `churchId`
- `userId`
- `personId`
- `role`
- `status`

Person:

- `id`
- `churchId`
- `firstName`
- `lastName`
- `displayName`
- `email`
- `phone`
- `familyId`
- `teamIds`
- `groupIds`
- `createdAt`
- `updatedAt`

Family:

- `id`
- `churchId`
- `displayName`
- `primaryPersonId`
- `memberPersonIds`

Group:

- `id`
- `churchId`
- `teamId`
- `name`
- `type`
- `leaderPersonIds`
- `memberPersonIds`

Team:

- `id`
- `churchId`
- `name`
- `description`
- `leaderUserId`

Event:

- `id`
- `churchId`
- `teamId`
- `groupId`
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
- `assigneePersonId`
- `assigneeUserId`
- `status`

Assignment response:

- `id`
- `churchId`
- `eventId`
- `assignmentId`
- `response`
- `responderLabel`
- `respondedAt`

Care action:

- `id`
- `churchId`
- `personId`
- `familyId`
- `eventId`
- `teamId`
- `groupId`
- `title`
- `description`
- `ownerUserId`
- `dueAt`
- `status`
- `createdAt`
- `completedAt`

Comment:

- `id`
- `churchId`
- `targetType`
- `targetId`
- `authorUserId`
- `body`
- `createdAt`
- `updatedAt`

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

Activity entry:

- `id`
- `churchId`
- `actorUserId`
- `verb`
- `targetType`
- `targetId`
- `summary`
- `createdAt`

## Status Enums

Assignment status:

- `pending`
- `confirmed`
- `declined`
- `unfilled`

Assignment response:

- `confirm`
- `decline`

Care action status:

- `open`
- `blocked`
- `done`

Notification status:

- `draft`
- `test_sent`
- `sent`
- `failed`

Group type:

- `small_group`
- `serving_team`
- `ministry`
- `class`
- `other`

Comment target type:

- `event`
- `assignment`
- `care_action`
- `person`
- `group`

## Recommendation

Keep the first API explicit and boring. NestJS gives structure; it should not become permission to abstract away the workflows before they are proven.
