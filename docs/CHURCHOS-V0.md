# churchOS v0

## Purpose

Define the first real wedge for `churchOS` so it starts as a focused web portal and earns the right to expand later.

## Product Thesis

Many churches run weekly operations through text threads, spreadsheets, paper notes, and volunteer memory.

`churchOS` should reduce that operational fog.
The first version should help staff and ministry leaders know what is happening, who owns it, and what still needs attention.

## Positioning

`churchOS` is a church operations portal for teams that need clearer coordination without enterprise-software overhead.

## First Buyer

Primary buyer:

- church admin
- executive pastor
- operations pastor
- lead pastor at smaller churches

## Primary Users

Primary users in v0:

- staff
- ministry leaders
- volunteer coordinators

Secondary users later:

- volunteers
- congregation members

## Core Problem

The pain is not just communication.
It is operational drift:

- unclear ownership
- missed follow-up
- staffing gaps
- event confusion
- too many disconnected tools

## v0 Wedge

The first wedge is:

- shared calendar
- serving plans
- follow-up tracking

In practical terms, this means:

- a church workspace
- team and ministry organization
- event scheduling
- role assignments
- task tracking
- object-linked updates and notifications

## Jobs To Be Done

The product should help users:

- see what ministries and events are happening this week
- assign people to serve and confirm coverage
- track follow-up after services, meetings, and care needs
- prevent handoffs from disappearing into text threads
- keep operators aligned without extra chaos

## v0 Feature Set

### Church Workspace

- one church account
- role-based access for staff and leaders
- ministries or teams as organizational units

### Shared Operations Calendar

- create and edit events
- assign event owners
- attach notes, locations, and staffing needs
- support weekly and monthly views

### Serving Plans

- define service or event roles
- assign people to those roles
- mark assignments as pending, confirmed, or unfilled
- surface gaps clearly

### Follow-Up Tracking

- create tasks tied to ministries, events, or people
- assign owners and due dates
- track open and completed work
- support basic care-oriented follow-up without making v0 a full CRM

### Internal Updates

- comments and updates tied to events, tasks, and assignments
- notifications for important changes

This should remain work-linked, not a generic chat product.

### Dashboard

- upcoming events
- coverage gaps
- overdue tasks
- recent activity
- team snapshot

## Explicitly Out Of Scope

Not in v0:

- online giving
- banking or budgeting integrations
- full accounting
- website builder
- sermon hosting
- full member social network
- advanced child check-in
- congregation mobile app

## Why Web First

Web is the right first surface because the heavy coordination work happens on desktop:

- schedules
- dashboards
- permissions
- admin workflows

Mobile should come later as a fast-action layer, not as the initial center of gravity.

## Mobile Later

A mobile app becomes justified when the product proves demand for:

- assignment confirmations
- quick task completion
- push notifications
- urgent leader updates

## Early Success Metrics

- weekly active staff and leaders
- events managed in the system
- assignments created and confirmed
- follow-up tasks completed on time
- church retention after 30 and 60 days

## Ideal Early Customer

- small to mid-sized church
- enough staff and volunteer activity to feel operational pain
- not so large that enterprise requirements dominate immediately
- currently juggling multiple manual tools

## Product Principles

- calm the week down
- make ownership visible
- reduce dropped handoffs
- stay simple for non-technical staff
- allow more control without turning noisy

## Suggested Stack

- React + TypeScript + MUI
- Express + TypeScript
- Firestore
- logging from day one
- simple but deliberate permission model

## Open Questions

- Is the first buyer more often an admin or an operations pastor?
- Should care-oriented follow-up be in v0, or should it wait?
- Do volunteer confirmations matter in v0, or can staff manage assignments directly at first?

## Current Recommendation

Build `churchOS` first as a staff-and-leader web portal.
Keep the first spear narrow:

- shared calendar
- serving plans
- follow-up tracking
