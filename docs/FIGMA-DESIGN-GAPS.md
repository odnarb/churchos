# Figma Design Gaps

This document reviews the dashboard design exported in `figma-design/` and calls out what can be implemented directly, what needs adaptation, and what still needs design or product decisions before implementation.

Reviewed sources:

- `figma-design/README.md`
- `figma-design/src/imports/ChurchOS-Figma-Redesign-Brief.md`
- `figma-design/src/app/components/Dashboard.tsx`
- `figma-design/src/app/components/Layout.tsx`
- `figma-design/src/app/routes.tsx`
- `figma-design/src/app/components/People.tsx`
- `figma-design/src/app/components/people/Families.tsx`
- `figma-design/src/app/components/people/FamilyDetail.tsx`
- `figma-design/src/app/components/Care.tsx`

## Summary

The Figma direction is implementable as a product direction, but it is not a drop-in implementation for the current app.

The current app already supports the broad operating model: dashboard, calendar, serving, people, care/task follow-up, activity, teams, demo data, API-backed records, and early family/group/comment backend work. The Figma design pushes the product toward a stronger ministry operating system with attention surfaces, family context, visibility controls, administration, notifications, and marketplace planning.

The primary implementation gaps are data contracts, route hierarchy, visibility semantics, and a design-system mismatch.

## Directly Implementable

These parts of the design can be implemented with the current codebase with limited product risk:

- Dashboard ministry-health cards for events, volunteer coverage, care follow-ups, and general activity.
- A dashboard section similar to "Needs your attention" using current events, assignments, tasks, and recent activity.
- Quick actions for adding an event, logging a care item, filling volunteer roles, and adding a person.
- A dedicated visual treatment for priority follow-up work on the dashboard.
- Activity Center patterns, since the current app already has `/app/activity`.
- Basic visibility badges as a UI component, provided the first version is display-only or backed by a small local field.

## Needs Adaptation

These parts can be implemented, but the Figma design needs to be adapted to current app structure:

- The Figma app shell uses a left sidebar with Dashboard, Calendar, Serving, People, Care, and Administration. The current app uses its own shell and routes under `/app`.
- Figma treats Care as a top-level ministry workflow. The current app's nearest equivalent is tasks and follow-up work.
- Figma has Activity and Notifications as separate top-level icon routes. The current app currently places notification drafts and executions inside Activity.
- Figma places Groups under People. The current app still has teams and people as separate top-level operational areas.
- Figma uses hardcoded dashboard examples. Current implementation should use API/demo data instead of static names and counts.
- Figma uses Tailwind/shadcn-style components and lucide icons. The current app uses custom CSS and a different visual language.

## Not Yet Implementable 1:1

These items should not be implemented exactly as designed until the missing product or data contracts are resolved.

### Family Detail

The Figma design includes family-centered navigation and a family detail screen. Backend family primitives exist, but the current web app does not yet have a complete family data flow.

Missing implementation details:

- Person-to-family relationship in the web data contract.
- Family detail API shape for household members, children, guardians, and care context.
- Rules for showing child records and restricted family information.
- Empty and partial-family states.

### Shepherding Timeline

The design brief describes people profiles as pastoral timelines rather than contact records.

Missing implementation details:

- Timeline event schema.
- Which records appear in the timeline.
- How comments, care notes, prayer requests, assignments, events, and visibility levels combine.
- Whether timeline entries are append-only audit records or derived views.

### People Requiring Attention

The dashboard design includes examples like visitor not contacted, repeated volunteer declines, families absent several weeks, and overdue prayer requests.

Missing implementation details:

- Canonical attention rules.
- Thresholds for each rule.
- Data sources for attendance, first-time visitors, declines, family absence, and prayer request age.
- Dismiss, snooze, assign, and resolution behavior.

### Team / Ministry Detail

Figma includes team detail routing. The current app has team management, but not a dedicated ministry-detail dashboard.

Missing implementation details:

- Team detail aggregate API.
- Membership, serving gaps, schedule coverage, activity, notes, and ownership model.
- Relationship between "Team" and "Ministry" naming.

### Notifications Center

The current app has notification drafts and executions inside Activity. Figma separates Notifications into its own center.

Missing implementation details:

- Whether Notifications is a queue, an audit log, or both.
- Draft review and approval flow.
- Recipient visibility and permission rules.
- Failure, retry, and delivery-status states.

### Administration

Figma introduces Administration as a top-level area.

Missing implementation details:

- Administration information architecture.
- Role and permission requirements.
- Which existing settings move under Administration.
- Whether Administration is visible to non-admin leaders.

### Marketplace

Figma includes a Marketplace placeholder, but roadmap guidance treats Marketplace as future Phase 4 planning.

Implementation guidance:

- If shown before validation, it should be clearly labeled as future planning or "Coming Soon."
- Marketplace should not appear as an active current workflow until the core product and first plugin are validated.

## Visibility Gaps

Visibility is the highest-risk cross-cutting design gap.

The docs now define visibility as important, and Figma references it conceptually, but implementation needs a canonical UI and data contract before visibility can be trusted across care workflows.

Required visibility levels need final design treatment:

- Public
- Team
- Leadership
- Pastoral
- Restricted

Design gaps to resolve:

- Badge appearance for each level.
- Compact badge variant for dense tables and lists.
- Full selector variant for note/comment creation.
- Read-only variant for restricted records.
- Warning state when a user cannot view a record.
- Placement rules across dashboard, people, care, activity, notes, comments, prayer requests, child records, and incident reports.
- Whether restricted content is hidden, summarized, redacted, or replaced by an access message.

Implementation cannot safely infer these choices from the dashboard alone.

## Design-System Gaps

The Figma bundle and current app use different visual systems.

Figma direction:

- Sidebar application shell.
- Blue/gray/white palette.
- Tailwind/shadcn component structure.
- Lucide icons.
- Card-based dashboard modules.

Current app:

- Custom CSS.
- Existing ChurchOS brand treatment.
- Route shell under `/app`.
- No direct shadcn component layer.

Decision needed:

- Should engineering migrate the app toward the Figma visual system, or adapt the Figma information architecture into the current app styling?

Without that decision, a direct implementation risks creating two competing UI systems.

## Missing States

The Figma design should add states for:

- Loading.
- Empty data.
- API degraded or fallback data.
- Permission denied.
- Restricted visibility.
- Mobile and tablet layouts.
- Long names, long event titles, and dense church calendars.
- Keyboard focus.
- Disabled actions.
- Failed notification delivery.
- Volunteer response pending, declined, accepted, and reassigned.

The current app already includes some degraded-data handling. Figma should define how those states should look in the new design system.

## Route Gaps

Figma routes that do not currently exist as implemented app routes:

- `/app/people/families`
- `/app/people/families/:id`
- `/app/people/groups`
- `/app/teams/:id`
- `/app/notifications`
- `/app/administration`
- `/app/administration/marketplace`

Current related routes:

- `/app`
- `/app/calendar`
- `/app/people`
- `/app/teams`
- `/app/events/:id`
- `/app/serving/:id`
- `/app/tasks`
- `/app/activity`

## Recommended Implementation Sequence

1. Adapt the dashboard to the Figma ministry-health and attention-required structure using existing app styling and live data.
2. Add a shared visibility badge component and finalize the visibility data contract before using it on sensitive records.
3. Add People subroutes for Families and Groups after the web API exposes the required family/group relationships.
4. Split Notifications out of Activity once notification workflows are clearly defined.
5. Add Team or Ministry detail after the aggregate data shape is defined.
6. Add Administration and Marketplace only after their permission model and phase labeling are clear.

## Questions For Figma

- Should the app adopt the Figma sidebar shell, or should the dashboard concepts be adapted into the current ChurchOS shell?
- Is the blue/gray/white visual system now canonical for ChurchOS?
- What are the mobile and tablet layouts for the dashboard, sidebar, and dense cards?
- What is the exact visibility badge and selector design for Public, Team, Leadership, Pastoral, and Restricted?
- How should restricted records appear to users without access?
- What are the canonical rules for "People requiring attention"?
- Should Marketplace be visible in the product before validation, or hidden until a later phase?
- Should Notifications be a separate center, or remain part of Activity until the workflow matures?
- Are Family Detail and Team Detail final enough to implement, or are they still directional concepts?
- How should degraded API states and fallback demo data appear in the Figma system?

---

Figma response:

This doc is a review of the Figma direction from the engineering app's perspective — most of what it calls out as "implementable" or "needs adaptation" is already built in this Make prototype:

Already in this build:

Dashboard ministry-health row, "Needs your attention", "People requiring attention", quick actions
Activity Center and Notifications Center as separate routes
People → Families / Groups subroutes, Family Detail, Team Detail
Administration + Marketplace ("Coming Soon")
Visibility badge component with all 5 levels (Public/Team/Leadership/Pastoral/Restricted) used on Care, FamilyDetail, People notes
Sidebar shell, blue/gray/white palette, lucide icons, card modules
Gaps the doc raises that this prototype does not yet cover (most are design decisions, but a few are buildable):

Visibility variants — only the inline badge exists. Doc asks for: compact (dense tables), full selector (note creation), read-only, and "you can't view this" warning state.
Missing states — loading, empty data, permission-denied, API-degraded, failed-delivery, keyboard focus, mobile/tablet refinements.
Restricted record treatment — hidden vs redacted vs access-message.
Attention rules — the dashboard items are hardcoded; no dismiss/snooze/assign affordances.
The rest (data contracts, family API shape, notification queue semantics, admin permission model, Marketplace phasing) are product/backend decisions the doc itself flags as blockers — not something to implement speculatively in the prototype.

Most of the doc's "implementable" items are already built. The remaining gaps worth adding here are mostly visual/state work — the rest are product decisions the doc flags as blockers.

---

Figma remediation doc:

[PASTED]

# Figma Design Gaps — Prototype Remediation

Companion to callouts in `src/imports/FIGMA-DESIGN-GAPS.md`. Documents what was actually built in the Figma Make prototype to close each design gap, and what remains blocked on product/backend decisions.

Reviewed: 2026-05-31

## Summary

The prototype now covers every gap that is purely design work. Three substantive remediations landed:

1. Visibility variants (compact, selector, restricted placeholder) and global cursor/focus rules.
2. Shared missing-state primitives (loading, empty, degraded, error, permission denied).
3. Dashboard attention interactions (snooze, reassign, dismiss with reason, undo).

Everything still open is flagged in the gaps doc itself as needing product or data-contract decisions, not more prototype code.

---

## 1. Visibility Variants

**Gap:** The doc called visibility "the highest-risk cross-cutting design gap." Only a single inline badge existed; compact, selector, and restricted-record variants were missing, and per-level semantics were not defined in the UI.

**File:** `src/app/components/Visibility.tsx`

**What landed:**

- Added a `description` to each `VisibilityLevel` (Public / Team / Leadership / Pastoral / Restricted), surfaced in tooltips and the selector menu so the semantics are consistent across the app.
- `Visibility` — the existing inline pill, now with description in its tooltip.
- `VisibilityDot` — icon-only badge sized for dense lists/tables. Carries the same color tokens and an accessible label.
- `VisibilitySelector` — dropdown selector with icon, label, one-line description, and a check mark on the current value. Closes on outside click. Wired into Care's "New care item" composer.
- `RestrictedPlaceholder` — dashed-border placeholder shown in place of records the user can't view. Includes the level badge, a one-line summary, and a "contact a pastor" fallback line. Used in Family Detail to show that a pastoral note exists but is hidden.

**Side effect — global pointer/focus rules** (`src/styles/theme.css`):

- `button:not(:disabled)`, `a`, `[role="button"]`, `summary`, `label[for]` → `cursor: pointer`.
- `button:disabled`, `[aria-disabled="true"]` → `cursor: not-allowed`, plus `opacity: 0.55` on disabled buttons.
- `:focus-visible` → 2px `#4A90E2` outline with 2px offset so keyboard navigation is visible on every interactive element.

**Still open (product decisions):**

- Final placement rules across every record type (incident reports, child records, prayer requests, etc.).
- Whether restricted content is hidden, summarized, redacted, or replaced by an access message — the prototype demonstrates the "replaced by access message" pattern via `RestrictedPlaceholder` but other treatments are not yet built.
- The data-contract side of visibility (server-enforced, client-enforced, both).

---

## 2. Missing States Pass

**Gap:** The Figma direction did not define loading, empty, permission-denied, degraded, or keyboard-focus treatments. The prototype previously had ad-hoc messages or none.

**New file:** `src/app/components/States.tsx` — shared primitives:

- `Skeleton`, `SkeletonCard`, `SkeletonRow` — pulsing gray placeholders for loading. Carry `role="status"` and `aria-label`.
- `EmptyState` — icon + title + message + optional CTA in a dashed-border card. Used for "no results" and zero-data screens.
- `DegradedBanner` — amber inline banner with WiFi-off icon, message, and optional Retry button. For "showing cached data" situations.
- `ErrorState` — recoverable failure card with "Try again" button in the brand blue.
- `PermissionDenied` — pastoral-purple shield card explaining the access denial with "Ask a pastor" fallback line.

**Wired into screens:**

- `Care.tsx` — `EmptyState` now renders when the current filter has no matching items. Copy adapts to the filter ("Everyone's been followed up with. Nice work." vs "You're caught up." vs "Add the first care item…"). The CTA opens the new-care composer in place.

**Global focus ring** added in the same pass as the visibility work (see above).

**Why the other primitives are not yet placed in screens:**

The prototype does not currently fetch data, so `Skeleton*`, `DegradedBanner`, `ErrorState`, and `PermissionDenied` would be dead UI elements forced into "always on" or gated behind a never-true flag. They are defined, tested-by-import, and ready for wiring once the prototype gains real data flows. Forcing them visible now would create noise the user has to dismiss every reload.

**Still open (product decisions):**

- Mobile and tablet refinements per screen.
- Long-name and dense-calendar truncation rules.
- Failed-notification-delivery treatment (needs the notifications workflow defined first).
- Volunteer response sub-states (pending / declined / accepted / reassigned) — needs the serving data model.

---

## 3. Attention-Item Interactions

**Gap:** Dashboard "Needs your attention" and "People requiring attention" were display-only. The doc flagged that snooze/dismiss/assign behavior was not yet defined.

**File:** `src/app/components/Dashboard.tsx`

**What landed:**

- Each attention item (task or person) now has a `…` overflow menu with three actions:
  - **Snooze** — three prototype defaults: "Until tomorrow", "Until next week", "Until Sunday".
  - **Reassign** — pick from the seeded teammate list (Pastor Reese, Pastor Mike, Sarah K., Tom R., Anna J.).
  - **Dismiss** — three preset reasons (Already handled / Not relevant / Duplicate) plus a free-text "Other reason…" input. The OK button stays disabled until the user types a non-empty reason.
- Resolved items disappear from their list and appear in an inline strip below People with the action taken (e.g., "Marlene Okafor — snoozed until Sunday") and an **Undo** link that restores them.
- Empty states ("All clear — you're caught up.", "No one needs extra attention right now.") replace the lists when fully resolved.
- All menus close on outside click and on resolution.

**Prototype defaults the team should validate:**

- The three snooze durations (tomorrow / next week / Sunday) are pastoral-rhythm choices, not engineering decisions.
- The dismiss reason list (Already handled / Not relevant / Duplicate) is a placeholder taxonomy.
- "Reassign" pulls from a hardcoded teammate list; in production it should pull from the staff/leader directory and respect each item's visibility level.
- Undo is currently session-local; persistence and a time-bounded undo window are not implemented.

**Still open (per the gaps doc):**

- Canonical attention rules and thresholds (what triggers an item, when it ages out).
- Data sources for attendance, first-time visitors, serving declines, family absence, prayer-request age.
- Whether snooze is per-user or per-item; whether dismiss is reversible after the session ends.
- Permission model: who can dismiss someone else's assigned item.

---

## Items intentionally not implemented

The gaps doc itself flags these as design or product blockers, not prototype work. Listed here so the next reviewer doesn't re-derive the decision.

| Item | Why not built |
|---|---|
| Family Detail data contract | Backend has family primitives, but person↔family relationship and child-record rules are undefined. |
| Shepherding timeline schema | Event types, ordering, and audit-vs-derived semantics undecided. |
| Attention rule thresholds | Doc explicitly defers: "Canonical attention rules" are missing. |
| Team / Ministry detail aggregate API | Membership, coverage, and Team-vs-Ministry naming undecided. |
| Notifications queue semantics | Queue vs audit log vs both is undecided; failure/retry states unspecified. |
| Administration IA + permission model | Roles, ownership, and what moves under Administration are undecided. |
| Marketplace activation | Phase 4 per roadmap; intentionally rendered as "Coming Soon" only. |

---

## Files changed

| File | Change |
|---|---|
| `src/app/components/Visibility.tsx` | Added `VisibilityDot`, `VisibilitySelector`, `RestrictedPlaceholder`; added per-level descriptions. |
| `src/app/components/States.tsx` | New — shared loading / empty / degraded / error / permission-denied primitives. |
| `src/app/components/Care.tsx` | Wired new-care composer with `VisibilitySelector`; wired `EmptyState` for filtered-empty list. |
| `src/app/components/people/FamilyDetail.tsx` | Added `RestrictedPlaceholder` example to the notes section. |
| `src/app/components/Dashboard.tsx` | Replaced static attention rows with interactive items (snooze / reassign / dismiss-with-reason / undo). |
| `src/styles/theme.css` | Global cursor rules for buttons/links, `:focus-visible` ring, disabled opacity. |

## Codex Phase 2 Alignment Assessment

Reviewed against the current Phase 2 backend/domain shape on 2026-05-31.

The new Figma design is directionally aligned with Phase 2. Codex can apply the visual and interaction patterns to the current app without needing the prototype to be production-scale complete. The major caution is that several Figma screens imply richer data than the backend currently exposes through the web app. Those should be treated as progressive enhancement areas, not reasons to block the design pass.

### Aligned Enough To Implement Now

- Dashboard ministry health can be derived from existing `events`, `assignments`, `assignmentResponses`, `tasks`, `people`, `activity`, `notificationDrafts`, and `notificationExecutions`.
- Calendar and serving coverage patterns align with existing `events`, event assignments, assignment responses, and public assignment response routes.
- Care and follow-up patterns align with the current `tasks` / `care-actions` API aliases.
- People list and team membership patterns align with current `people`, `teams`, and `teamIds`.
- Families and groups are present in the Phase 2 backend via `Family` and `Group` domain records plus `/families` and `/groups` endpoints.
- Comments are present as contextual records for `event`, `assignment`, `care_action`, `person`, and `group`.
- Activity and notification primitives exist as backend concepts.

### Major Backend Misalignments

These are the gaps most likely to affect a faithful implementation of the new design.

1. Visibility is UI-only right now.

   The Figma design has a strong visibility system, but Phase 2 shared records do not yet include a `visibility` field. This affects care actions, comments, people notes, family notes, prayer requests, child records, and restricted placeholders. The backend also does not enforce visibility rules yet.

2. Care actions are not person/family-centered enough for the design.

   Current `Task` records can point to a `teamId` and `eventId`, but not directly to a `personId`, `familyId`, request type, pastoral category, or visibility level. The Figma Care screen can still be adapted, but a real pastoral follow-up workflow needs richer targeting.

3. People profiles do not yet support the shepherding timeline.

   Current `Person` records include name, email, phone, and `teamIds`. The design expects family context, groups, serving history, care timeline, recent activity, notes, and visibility-aware pastoral records. Some of that can be assembled, but there is no canonical timeline API.

4. Families exist, but not at the detail depth shown in Figma.

   The backend has `Family.displayName`, `primaryPersonId`, and `memberPersonIds`. It does not yet model parent/child relationships, guardianship, household roles, child-record restrictions, family care timeline, or family-level notes.

5. Groups exist, but team/ministry detail is not an aggregate backend surface.

   The backend has `Group` and `Team` records, but there is no `/teams/:teamId` read endpoint or aggregate endpoint for members, upcoming events, coverage, open care actions, and activity. Figma's Team Detail should initially be composed client-side from existing lists or deferred until an aggregate endpoint exists.

6. Notifications backend is draft/execution-oriented, not inbox-oriented.

   Phase 2 supports notification drafts, sends, test sends, and execution history. The Figma Notifications Center looks like an in-app inbox with unread state. That is a different product surface and will need either a derived view or a new notification-inbox model.

7. Attention rules are not backend-backed.

   Figma's "People requiring attention" examples depend on rules like visitor not contacted, repeated serving declines, family absence, and overdue prayer request follow-up. Phase 2 has enough data for simple serving/task signals, but not attendance, visitor lifecycle, prayer-request age, or persistent snooze/reassign/dismiss state.

8. Activity records are too thin for rich timeline UI.

   Current `ActivityItem` has `type`, `message`, and `createdAt`. Figma activity/timeline surfaces imply actor, target entity, target route, icon/tone, visibility, and grouped metadata. The current model can render a simple feed but not a robust activity center.

9. Administration and Marketplace are design shells only.

   The backend has roles at the membership level, but there are no administration settings APIs, role-management APIs, workspace settings APIs, marketplace APIs, or plugin installation flows. The Figma "Coming Soon" marketplace treatment remains appropriate.

10. Web data loading does not yet include all Phase 2 backend records.

   The current web dashboard loader fetches events, assignments, assignment responses, tasks, teams, people, activity, notification drafts, and notification executions. It does not yet fetch families, groups, or comments, even though the backend exposes them. Applying the design should include a small web data-contract pass before building Family Detail, Groups, and notes-heavy views.

### Recommended Codex Implementation Approach

Apply the new Figma direction in layers:

1. Implement shell, dashboard layout, care UI, people UI, and route structure using existing live data first.
2. Add web API loading for families, groups, and comments before implementing Family Detail and Groups as real screens.
3. Introduce visibility as a shared frontend type and badge component, but keep it display-only until backend fields and enforcement are added.
4. Use derived dashboard attention signals only where Phase 2 data supports them: unfilled assignments, declined assignment responses, overdue/open tasks, and notification draft state.
5. Keep visitor absence, prayer-request age, child records, restricted pastoral notes, and safeguarding workflows as future backend-contract work.

### Bottom Line

There are meaningful backend gaps, but no major reason to reject the new design direction. The design is aligned with where Phase 2 is going. The immediate implementation should avoid pretending that visibility enforcement, pastoral timelines, notification inboxes, and attention rules are fully backed by the API today.
