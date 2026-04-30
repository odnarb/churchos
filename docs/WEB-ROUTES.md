# churchOS Web Routes

## Purpose

Define the first route map for the `churchOS` operator portal.

## v0 Route Map

- `/signin`
- `/respond/assignments/:assignmentId`
- `/app`
- `/app/calendar`
- `/app/people`
- `/app/families/:familyId`
- `/app/groups`
- `/app/groups/:groupId`
- `/app/teams`
- `/app/events/:eventId`
- `/app/serving/:eventId`
- `/app/care`
- `/app/care/:careActionId`
- `/app/activity`

## Route Intent

### `/signin`

Staff-facing sign-in shell for entering the operator portal.

### `/respond/assignments/:assignmentId`

Public volunteer-facing response page for a specific assignment reminder.

### `/app`

The dashboard.
This is the command-center page and should be the default post-login destination.

### `/app/calendar`

Weekly and monthly views for events and staffing needs.

### `/app/people`

Directory view for the people records that power assignments, reminders, care actions, families, and ministry visibility.

### `/app/families/:familyId`

Family detail with household members, related notes, event context, and open care actions.

### `/app/groups`

Lite group list for small groups, serving teams, classes, and ministry structures.

### `/app/groups/:groupId`

Group detail with members, linked events, leaders, and related care context.

### `/app/teams`

Team creation and editing for the ownership lanes that power events, tasks, and staffing.

### `/app/events/:eventId`

Event detail, notes, ownership, and staffing context.

### `/app/serving/:eventId`

Serving-plan view for role assignments, confirmations, and gaps.

### `/app/care`

Care and follow-up queue across people, families, ministries, groups, and events.

### `/app/care/:careActionId`

Care action detail with owner, due date, status, linked person/family/event/group context, and comments.

### `/app/activity`

Recent updates, comments, care changes, assignment responses, and notifications tied to work objects.

## Route Principles

- keep navigation task-oriented
- avoid route sprawl early
- optimize for operators who revisit the same core screens weekly
- gate sensitive routes by operator role, even in prototype mode
- keep care and people context visible without becoming a full CRM
