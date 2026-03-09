# Outreach Tracker Guide

## Purpose

Use the tracker to keep outreach, demos, and pilot follow-up in one place.

This is meant to work in:

- Google Sheets
- Excel
- Numbers

## Status Values

Use one of these:

- `to-research`
- `ready-to-contact`
- `contacted`
- `replied-positive`
- `replied-negative`
- `demo-booked`
- `demo-complete`
- `pilot-candidate`
- `pilot-active`
- `nurture`
- `closed-lost`

## Priority Tier

- `A`: strongest fit, highest urgency, or warmest access
- `B`: decent fit, worth real effort
- `C`: lower confidence, opportunistic only

## Scoring

Use `1-5` for each:

- `fit_score`
  - how well the contact matches the buyer/user profile
- `pain_score`
  - how likely they are to feel weekly coordination pain
- `warmth_score`
  - how strong the intro or relationship path is

Simple ranking formula:

- start with `A` tier first
- inside each tier, prioritize higher `fit_score + pain_score + warmth_score`

## Buyer Fit

Suggested values:

- `high`
- `medium`
- `low`

Use `buyer_fit` for purchasing influence.
Use `user_fit` for likelihood they would live in the product weekly.

## Cadence Steps

- `step-0`: research target
- `step-1`: first outreach
- `step-2`: first follow-up
- `step-3`: second follow-up or warm intro ask
- `step-4`: booked demo
- `step-5`: post-demo follow-up
- `step-6`: pilot discussion

## Next Touch Types

Suggested values:

- `research`
- `email-or-dm`
- `follow-up-1`
- `follow-up-2`
- `warm-intro-ask`
- `book-demo`
- `run-demo`
- `post-demo-follow-up`
- `pilot-conversation`

## Minimum Fields To Fill

For every live target, fill at least:

- `status`
- `priority_tier`
- `fit_score`
- `pain_score`
- `warmth_score`
- `contact_name`
- `church_name`
- `role`
- `source`
- `buyer_fit`
- `user_fit`
- `next_step_date`
- `next_action`
- `owner`

## After Every Touch

Update immediately:

- `last_contacted`
- `next_step_date`
- `cadence_step`
- `next_touch_type`
- `strongest_pain_quote`
- `interest_level`
- `objection`
- `next_action`
- `notes`

## Recommended Weekly Rhythm

- Monday: add and score new targets
- Tuesday: first outreach wave
- Thursday: follow-up wave
- Friday: review replies, demos, and next actions

## Recommendation

Load 10 targets first.

Do not build a giant spreadsheet before outreach starts.
The point is to create momentum, not admin work.
