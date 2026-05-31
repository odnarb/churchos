export const membershipRoles = [
  "owner",
  "admin",
  "leader",
  "coordinator",
] as const;

export type MembershipRole = (typeof membershipRoles)[number];

export const assignmentStatuses = [
  "pending",
  "confirmed",
  "unfilled",
] as const;

export type AssignmentStatus = (typeof assignmentStatuses)[number];

export const taskStatuses = [
  "open",
  "blocked",
  "done",
] as const;

export type TaskStatus = (typeof taskStatuses)[number];

export const notificationChannels = [
  "sms",
  "email",
  "push",
  "in_app",
  "webhook",
] as const;

export type NotificationChannel = (typeof notificationChannels)[number];

export interface Church {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface ChurchMembership {
  id: string;
  churchId: string;
  userId: string;
  role: MembershipRole;
  createdAt: string;
}

export interface Team {
  id: string;
  churchId: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface TeamCreateInput {
  name: string;
}

export interface TeamUpdateInput {
  name: string;
}

export interface Person {
  id: string;
  churchId: string;
  name: string;
  email: string;
  phone: string;
  teamIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PersonCreateInput {
  name: string;
  email: string;
  phone: string;
  teamIds: string[];
}

export interface PersonUpdateInput {
  name: string;
  email: string;
  phone: string;
  teamIds: string[];
}

/** A household or family grouping used for people visibility and care context. */
export interface Family {
  id: string;
  churchId: string;
  displayName: string;
  primaryPersonId: string | null;
  memberPersonIds: string[];
  createdAt: string;
  updatedAt: string;
}

/** Payload for creating a family grouping. */
export interface FamilyCreateInput {
  displayName: string;
  primaryPersonId: string | null;
  memberPersonIds: string[];
}

/** Payload for updating a family grouping. */
export interface FamilyUpdateInput {
  displayName: string;
  primaryPersonId: string | null;
  memberPersonIds: string[];
}

/** A lightweight ministry, class, small group, or serving group. */
export interface Group {
  id: string;
  churchId: string;
  teamId: string | null;
  name: string;
  type: "small_group" | "serving_team" | "ministry" | "class" | "other";
  leaderPersonIds: string[];
  memberPersonIds: string[];
  createdAt: string;
  updatedAt: string;
}

/** Payload for creating a groups-lite record. */
export interface GroupCreateInput {
  name: string;
  type: Group["type"];
  leaderPersonIds: string[];
  memberPersonIds: string[];
  teamId: string | null;
}

/** Payload for updating a groups-lite record. */
export interface GroupUpdateInput {
  name: string;
  type: Group["type"];
  leaderPersonIds: string[];
  memberPersonIds: string[];
  teamId: string | null;
}

export interface Event {
  id: string;
  churchId: string;
  teamId: string;
  title: string;
  startsAt: string;
  endsAt: string;
  location: string;
  notes: string;
  ownerUserId: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventCreateInput {
  endsAt: string;
  location: string;
  notes: string;
  startsAt: string;
  teamId: string;
  title: string;
}

export interface EventUpdateInput {
  endsAt: string;
  location: string;
  notes: string;
  startsAt: string;
  teamId: string;
  title: string;
}

export interface ActivityItem {
  id: string;
  churchId: string;
  type: string;
  message: string;
  createdAt: string;
}

export interface NotificationDraft {
  id: string;
  churchId: string;
  targetType: "assignment" | "task";
  targetId: string;
  channel: NotificationChannel;
  audienceLabel: string;
  summary: string;
  messageSubject?: string | null;
  messageBody?: string | null;
  emailSubject: string | null;
  emailBody: string | null;
  smsText: string | null;
  actionLabel: string | null;
  actionUrl: string | null;
  status: "prepared" | "sent";
  createdAt: string;
}

export interface NotificationDraftCreateInput {
  targetType: "assignment" | "task";
  targetId: string;
  channel: NotificationChannel;
  audienceLabel: string;
  summary: string;
  messageSubject?: string | null;
  messageBody?: string | null;
  emailSubject: string | null;
  emailBody: string | null;
  smsText: string | null;
  actionLabel: string | null;
  actionUrl: string | null;
}

export interface NotificationDraftUpdateInput {
  audienceLabel: string;
  summary: string;
  messageSubject?: string | null;
  messageBody?: string | null;
  emailSubject: string | null;
  emailBody: string | null;
  smsText: string | null;
  actionLabel: string | null;
  actionUrl: string | null;
}

export interface NotificationDraftSendInput {
  actorLabel: string;
}

export interface NotificationExecution {
  id: string;
  churchId: string;
  draftId: string;
  targetType: "assignment" | "task";
  targetId: string;
  channel: NotificationChannel;
  audienceLabel: string;
  summary: string;
  messageSubject?: string | null;
  messageBody?: string | null;
  emailSubject: string | null;
  emailBody: string | null;
  smsText: string | null;
  actionLabel: string | null;
  actionUrl: string | null;
  actorLabel: string;
  deliveryTarget: string;
  status: "sent" | "tested";
  provider: "mock";
  providerReference: string;
  sentAt: string;
}

export interface AssignmentResponse {
  id: string;
  churchId: string;
  eventId: string;
  assignmentId: string;
  response: "confirmed" | "declined";
  responderLabel: string;
  respondedAt: string;
}

export interface AssignmentRespondInput {
  response: "confirmed" | "declined";
  responderLabel: string;
}

export interface Assignment {
  id: string;
  churchId: string;
  eventId: string;
  roleName: string;
  assigneeUserId: string | null;
  status: AssignmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentCreateInput {
  assigneeUserId: string | null;
  roleName: string;
  status: AssignmentStatus;
}

export interface AssignmentUpdateInput {
  assigneeUserId: string | null;
  status: AssignmentStatus;
}

export interface Task {
  id: string;
  churchId: string;
  teamId: string | null;
  eventId: string | null;
  title: string;
  description: string;
  ownerUserId: string;
  dueAt: string | null;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TaskCreateInput {
  description: string;
  dueAt: string | null;
  eventId: string | null;
  title: string;
}

export interface TaskUpdateInput {
  description: string;
  dueAt: string | null;
  eventId: string | null;
  status: TaskStatus;
  title: string;
}

/** A contextual note attached to a workflow or people record. */
export interface Comment {
  id: string;
  churchId: string;
  targetType: "event" | "assignment" | "care_action" | "person" | "group";
  targetId: string;
  authorUserId: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

/** Payload for creating a contextual comment. */
export interface CommentCreateInput {
  targetType: Comment["targetType"];
  targetId: string;
  body: string;
}

/** Payload for updating a contextual comment. */
export interface CommentUpdateInput {
  body: string;
}

export interface EarlyAccessLeadInput {
  name: string;
  churchName: string;
  role: string;
  email: string;
  churchSizeRange: string;
  biggestPain: string;
}

export interface EarlyAccessLead extends EarlyAccessLeadInput {
  id: string;
  createdAt: string;
  source: "landing-page";
}
