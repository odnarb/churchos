import type {
  Assignment,
  AssignmentResponse,
  Comment,
  Event,
  Family,
  Group,
  NotificationDraft,
  NotificationExecution,
  Person,
  Task,
  Team,
} from "../../../../packages/shared/src/domain.js";

export interface ActivityItem {
  id: string;
  churchId: string;
  type: string;
  message: string;
  createdAt: string;
}

export interface DashboardData {
  source: "demo" | "mock-api";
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
}

export const demoChurchId = "grace-community";

export const demoTeams: Team[] = [
  {
    id: "hospitality",
    churchId: demoChurchId,
    name: "Hospitality",
    slug: "hospitality",
    createdAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "youth",
    churchId: demoChurchId,
    name: "Youth",
    slug: "youth",
    createdAt: "2026-03-08T00:00:00.000Z",
  },
];

export const demoPeople: Person[] = [
  {
    id: "user-admin-1",
    churchId: demoChurchId,
    name: "Forge Admin",
    email: "admin@gracecommunity.church",
    phone: "(555) 010-1000",
    teamIds: ["hospitality"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "user-ops-pastor",
    churchId: demoChurchId,
    name: "Avery Cole",
    email: "avery@gracecommunity.church",
    phone: "(555) 010-1100",
    teamIds: ["hospitality"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "user-youth-lead",
    churchId: demoChurchId,
    name: "Jordan Ellis",
    email: "jordan@gracecommunity.church",
    phone: "(555) 010-1200",
    teamIds: ["youth"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "user-maria",
    churchId: demoChurchId,
    name: "Maria Santos",
    email: "maria@gracecommunity.church",
    phone: "(555) 010-1300",
    teamIds: ["hospitality"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "user-demo-volunteer",
    churchId: demoChurchId,
    name: "Noah Price",
    email: "noah@gracecommunity.church",
    phone: "(555) 010-1400",
    teamIds: ["hospitality", "youth"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
];

export const demoFamilies: Family[] = [
  {
    id: "family-santos",
    churchId: demoChurchId,
    displayName: "Santos Family",
    primaryPersonId: "user-maria",
    memberPersonIds: ["user-maria"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "family-price",
    churchId: demoChurchId,
    displayName: "Price Family",
    primaryPersonId: "user-demo-volunteer",
    memberPersonIds: ["user-demo-volunteer"],
    createdAt: "2026-03-10T00:00:00.000Z",
    updatedAt: "2026-03-10T00:00:00.000Z",
  },
];

export const demoGroups: Group[] = [
  {
    id: "group-hospitality-leads",
    churchId: demoChurchId,
    teamId: "hospitality",
    name: "Hospitality Leads",
    type: "serving_team",
    leaderPersonIds: ["user-ops-pastor"],
    memberPersonIds: ["user-ops-pastor", "user-maria"],
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "group-youth-night",
    churchId: demoChurchId,
    teamId: "youth",
    name: "Youth Night Team",
    type: "ministry",
    leaderPersonIds: ["user-youth-lead"],
    memberPersonIds: ["user-youth-lead", "user-demo-volunteer"],
    createdAt: "2026-03-10T00:00:00.000Z",
    updatedAt: "2026-03-10T00:00:00.000Z",
  },
];

export const demoEvents: Event[] = [
  {
    id: "sun-9am-service",
    churchId: demoChurchId,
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
    churchId: demoChurchId,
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
];

export const demoAssignments: Assignment[] = [
  {
    id: "assignment-greeter-1",
    churchId: demoChurchId,
    eventId: "sun-9am-service",
    roleName: "Greeter",
    assigneeUserId: "user-maria",
    status: "confirmed",
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "assignment-lobby-host-1",
    churchId: demoChurchId,
    eventId: "sun-9am-service",
    roleName: "Lobby Host",
    assigneeUserId: null,
    status: "unfilled",
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
];

export const demoTasks: Task[] = [
  {
    id: "task-follow-up-prayer-1",
    churchId: demoChurchId,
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
    churchId: demoChurchId,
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
];

export const demoComments: Comment[] = [
  {
    id: "comment-prayer-follow-up-1",
    churchId: demoChurchId,
    targetType: "care_action",
    targetId: "task-follow-up-prayer-1",
    authorUserId: "user-admin-1",
    body: "Route urgent requests to Avery before Tuesday.",
    createdAt: "2026-03-08T00:00:00.000Z",
    updatedAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "comment-maria-note",
    churchId: demoChurchId,
    targetType: "person",
    targetId: "user-maria",
    authorUserId: "user-ops-pastor",
    body: "Reliable hospitality lead. Ask before adding weekday assignments.",
    createdAt: "2026-03-10T00:00:00.000Z",
    updatedAt: "2026-03-10T00:00:00.000Z",
  },
];

export const demoActivity: ActivityItem[] = [
  {
    id: "activity-1",
    churchId: demoChurchId,
    type: "event.updated",
    message: "Youth Night moved to Room B.",
    createdAt: "2026-03-08T00:00:00.000Z",
  },
  {
    id: "activity-2",
    churchId: demoChurchId,
    type: "assignment.unfilled",
    message: "Sunday 9 AM Service still needs a Lobby Host.",
    createdAt: "2026-03-08T00:00:00.000Z",
  },
];

export const demoNotificationDrafts: NotificationDraft[] = [
  {
    id: "notification-1",
    churchId: demoChurchId,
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
];

export const demoDashboardData: DashboardData = {
  source: "demo",
  teams: demoTeams,
  people: demoPeople,
  families: demoFamilies,
  groups: demoGroups,
  events: demoEvents,
  assignments: demoAssignments,
  assignmentResponses: [],
  tasks: demoTasks,
  comments: demoComments,
  activity: demoActivity,
  notificationDrafts: demoNotificationDrafts,
  notificationExecutions: [],
};
