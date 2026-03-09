# churchOS Web Routes

## Purpose

Define the first route map for the `churchOS` operator portal.

## v0 Route Map

- `/signin`
- `/respond/assignments/:assignmentId`
- `/app`
- `/app/calendar`
- `/app/people`
- `/app/teams`
- `/app/events/:eventId`
- `/app/serving/:eventId`
- `/app/tasks`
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

Directory view for the people records that power assignments, reminders, and event ownership.

### `/app/teams`

Team creation and editing for the ownership lanes that power events, tasks, and staffing.

### `/app/events/:eventId`

Event detail, notes, ownership, and staffing context.

### `/app/serving/:eventId`

Serving-plan view for role assignments, confirmations, and gaps.

### `/app/tasks`

Follow-up queue across ministries and events.

### `/app/activity`

Recent updates and notifications tied to work objects.

## Route Principles

- keep navigation task-oriented
- avoid route sprawl early
- optimize for operators who revisit the same core screens weekly
- gate sensitive routes by operator role, even in prototype mode
