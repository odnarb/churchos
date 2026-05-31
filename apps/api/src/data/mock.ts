import type {
  ActivityItem,
  Assignment,
  AssignmentResponse,
  Comment,
  EarlyAccessLead,
  Event,
  Family,
  Group,
  NotificationDraft,
  NotificationExecution,
  Person,
  Task,
  Team,
} from "../../../../packages/shared/src/domain.js";

export interface MockDatabase {
  churchId: string;
  teams: Team[];
  people: Person[];
  families: Family[];
  groups: Group[];
  events: Event[];
  assignments: Assignment[];
  assignmentResponses: AssignmentResponse[];
  tasks: Task[];
  comments: Comment[];
  activity: ActivityItem[];
  notificationDrafts: NotificationDraft[];
  notificationExecutions: NotificationExecution[];
  earlyAccessLeads: EarlyAccessLead[];
}

export const churchId = "grace-community";

export function createInitialDatabase(): MockDatabase {
  return {
    churchId,
    teams: [
      {
        id: "hospitality",
        churchId,
        name: "Hospitality",
        slug: "hospitality",
        createdAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "youth",
        churchId,
        name: "Youth",
        slug: "youth",
        createdAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    people: [
      {
        id: "user-admin-1",
        churchId,
        name: "Forge Admin",
        email: "admin@gracecommunity.church",
        phone: "(555) 010-1000",
        teamIds: ["hospitality"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "user-ops-pastor",
        churchId,
        name: "Avery Cole",
        email: "avery@gracecommunity.church",
        phone: "(555) 010-1100",
        teamIds: ["hospitality"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "user-youth-lead",
        churchId,
        name: "Jordan Ellis",
        email: "jordan@gracecommunity.church",
        phone: "(555) 010-1200",
        teamIds: ["youth"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "user-maria",
        churchId,
        name: "Maria Santos",
        email: "maria@gracecommunity.church",
        phone: "(555) 010-1300",
        teamIds: ["hospitality"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "user-demo-volunteer",
        churchId,
        name: "Noah Price",
        email: "noah@gracecommunity.church",
        phone: "(555) 010-1400",
        teamIds: ["hospitality", "youth"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    families: [
      {
        id: "family-santos",
        churchId,
        displayName: "Santos Family",
        primaryPersonId: "user-maria",
        memberPersonIds: ["user-maria"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    groups: [
      {
        id: "group-hospitality-leads",
        churchId,
        teamId: "hospitality",
        name: "Hospitality Leads",
        type: "serving_team",
        leaderPersonIds: ["user-ops-pastor"],
        memberPersonIds: ["user-ops-pastor", "user-maria"],
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    events: [
      {
        id: "sun-9am-service",
        churchId,
        teamId: "hospitality",
        title: "Sunday 9 AM Service",
        startsAt: "2026-03-15T15:00:00.000Z",
        endsAt: "2026-03-15T16:15:00.000Z",
        location: "Main Auditorium",
        notes: "Need lobby coverage and follow-up prayer routing after service.",
        ownerUserId: "user-ops-pastor",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "youth-night",
        churchId,
        teamId: "youth",
        title: "Youth Night",
        startsAt: "2026-03-18T01:00:00.000Z",
        endsAt: "2026-03-18T02:30:00.000Z",
        location: "Room B",
        notes: "Updated room assignment and snack setup.",
        ownerUserId: "user-youth-lead",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    assignments: [
      {
        id: "assignment-greeter-1",
        churchId,
        eventId: "sun-9am-service",
        roleName: "Greeter",
        assigneeUserId: "user-maria",
        status: "confirmed",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "assignment-lobby-host-1",
        churchId,
        eventId: "sun-9am-service",
        roleName: "Lobby Host",
        assigneeUserId: null,
        status: "unfilled",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    assignmentResponses: [],
    tasks: [
      {
        id: "task-follow-up-prayer-1",
        churchId,
        teamId: "hospitality",
        eventId: "sun-9am-service",
        title: "Follow up on prayer request cards",
        description: "Route requests to care team and confirm first outreach.",
        ownerUserId: "user-admin-1",
        dueAt: "2026-03-17T18:00:00.000Z",
        status: "open",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "task-youth-room-setup",
        churchId,
        teamId: "youth",
        eventId: "youth-night",
        title: "Confirm Room B setup",
        description: "Make sure projector and seating are ready before doors open.",
        ownerUserId: "user-youth-lead",
        dueAt: "2026-03-17T22:00:00.000Z",
        status: "blocked",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    comments: [
      {
        id: "comment-prayer-follow-up-1",
        churchId,
        targetType: "care_action",
        targetId: "task-follow-up-prayer-1",
        authorUserId: "user-admin-1",
        body: "Route urgent requests to Avery before Tuesday.",
        createdAt: "2026-03-08T00:00:00.000Z",
        updatedAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    activity: [
      {
        id: "activity-1",
        churchId,
        type: "event.updated",
        message: "Youth Night moved to Room B.",
        createdAt: "2026-03-08T00:00:00.000Z",
      },
      {
        id: "activity-2",
        churchId,
        type: "assignment.unfilled",
        message: "Sunday 9 AM Service still needs a Lobby Host.",
        createdAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    notificationDrafts: [
      {
        id: "notification-1",
        churchId,
        targetType: "assignment",
        targetId: "assignment-lobby-host-1",
        channel: "sms",
        audienceLabel: "Hospitality team leads",
        summary: "Reminder: Lobby Host is still unfilled for Sunday 9 AM Service.",
        emailSubject: null,
        emailBody: null,
        smsText:
          "Lobby Host is still unfilled for Sunday 9 AM Service. Review the response page and lock coverage before Sunday morning.",
        actionLabel: "Review serving response",
        actionUrl: "/respond/assignments/assignment-lobby-host-1",
        status: "prepared",
        createdAt: "2026-03-08T00:00:00.000Z",
      },
    ],
    notificationExecutions: [],
    earlyAccessLeads: [],
  };
}
