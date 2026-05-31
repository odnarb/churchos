# churchOS Demo Script

## Purpose

Give a repeatable path for live validation demos so the presenter can focus on
the church's reaction instead of remembering what to click.

Use this script for Phase 2 validation calls. Capture the outcome in
`VALIDATION.md` immediately after the call.

## Pre-Demo Checklist

- Start the API with `npm run dev:api`.
- Start the web app with `npm run dev:web`.
- Sign in as `admin@gracecommunity.church` / `churchos-admin`.
- Open `/app` and confirm the header says `Connected to mock API`.
- Keep `docs/product/VALIDATION.md` open for notes.

## Framing

Say:

```text
This is not trying to replace every church system. The first wedge is weekly
operations plus care follow-up: what is happening, where are the gaps, and who
needs attention.
```

Ask the church to react to whether the workflow matches their real week.

## Demo Path

1. Dashboard

Show:

- operator priorities
- upcoming events
- open serving gaps
- follow-up tasks
- recent activity

Ask:

- Does this match the first screen an operator would need?
- What is missing before a real weekly planning meeting?

2. Calendar

Show:

- upcoming events
- event creation
- event detail navigation

Ask:

- Who owns calendar accuracy today?
- Where do changes usually get lost?

3. Event Detail

Show:

- event context
- schedule/location edit
- related tasks
- serving plan link

Ask:

- Is this enough context for a ministry lead to act?
- What fields would be required before real use?

4. Serving Plan

Show:

- open roles
- quick assignment
- pending/confirmed states
- reminder draft creation

Ask:

- How do you currently find coverage gaps?
- Who sends reminders?
- What would make this safer or clearer?

5. Public Volunteer Response

Show:

- volunteer response link
- trust cue
- confirm and decline flow
- recorded response in the operator view

Ask:

- Would volunteers trust this?
- What copy or context would reduce confusion?

6. Care / Tasks

Show:

- follow-up queue
- task creation
- blocked/done states
- care-related task tied to an event

Ask:

- How do care needs become assigned follow-up today?
- Where do pastoral notes or sensitive details need stricter visibility?

7. People And Teams

Show:

- people directory
- team membership
- team ownership

Ask:

- Does this model match how work is actually owned?
- What should be visible only to leaders or pastoral staff?

8. Activity And Notifications

Show:

- activity stream
- notification draft preview
- test-send
- send log

Ask:

- Is this enough confidence before sending reminders?
- Who needs to audit communication history?

## Close

Ask:

- What part felt immediately useful?
- What part felt wrong or risky?
- What would stop you from piloting this?
- Who else should react to this workflow?

## After The Call

Record in `VALIDATION.md`:

- church profile
- current stack
- strongest pains
- objections
- safeguarding/care concerns
- outcome
- next step
- product or backlog changes suggested by the conversation
