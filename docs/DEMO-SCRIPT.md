# churchOS Demo Script

## Purpose

Run a live product conversation without rambling, feature-dumping, or losing the buyer thread.

## Demo Goal

Prove one thing:

`churchOS` helps church staff and ministry leaders coordinate the week more cleanly across events, serving coverage, follow-up work, and reminders.

## Before The Call

Have these ready:

- API running
- web app running
- demo admin account ready
- one sentence on who this is for
- one sentence on what this is not

Recommended run path:

```bash
cd /home/brandon/churchos
npm run dev:api:firestore
```

In another terminal:

```bash
cd /home/brandon/churchos
npm run dev:web
```

## Opening

Use something close to this:

"This is not a full church platform pitch. I want to show a narrow operations workflow for the weekly scramble around events, serving coverage, follow-up, and reminders."

## Demo Sequence

### 1. Sign-In

Show:

- operator sign-in page
- seeded operator roles

Say:

"The current prototype already has backend-backed demo sessions so the staff side behaves like a real operator product, not just a fake local screen."

### 2. Dashboard

Show:

- weekly view of events
- open tasks
- staffing gaps
- reminders and recent movement

Say:

"The point of the dashboard is not analytics theater. It is to show what needs movement this week."

### 3. Calendar And Event

Show:

- event list or calendar
- one event detail page
- event edits

Say:

"This is where the weekly schedule stops living across texts, spreadsheets, and side conversations."

### 4. Serving Plan

Show:

- role assignments
- unfilled coverage
- pending confirmations
- response history

Say:

"This is the real pressure point. Who is serving, what is still open, and what is still waiting on an answer?"

### 5. Tasks

Show:

- follow-up queue
- blocked vs open work
- task edits

Say:

"This is the layer that keeps post-event work from evaporating once the service is over."

### 6. Notifications

Show:

- prepared drafts
- draft editor
- sent execution log

Say:

"Operators can now prepare, edit, and send reminders without leaving the activity workspace."

### 7. Volunteer Response Flow

Show:

- public assignment response page
- confirm or decline path

Say:

"The reminder flow terminates in an actual response surface, not just another operator note."

## Questions To Ask During The Demo

- Where would this fit into your week?
- What part feels immediately useful?
- What part feels unnecessary?
- What is still missing for this to be believable?
- Who on your team would live in this most often?
- Would this replace anything you use now, or sit beside it at first?

## What To Watch For

Strong signs:

- they interrupt to tell you how they handle it today
- they point to a specific weekly failure mode
- they ask whether reminders or follow-up are real
- they can name the likely owner or buyer

Weak signs:

- they only react to generic church software ideas
- they mainly ask for unrelated features
- they say it looks nice but never connect it to a painful weekly problem

## Hard Close

End with one clear ask:

"If I tighten the reminder preview flow and a few operator details, would you be open to a second walkthrough or an early pilot conversation?"

## After The Call

Log immediately:

- strongest pain quote
- clearest objection
- who felt the pain
- whether they are a buyer, user, or influencer
- next action and date
