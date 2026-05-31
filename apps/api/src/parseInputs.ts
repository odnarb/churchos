import { notificationChannels } from "../../../packages/shared/src/domain.js";
import { notificationInputHasChannelContent } from "./notifications/channels.js";

import type {
  AssignmentCreateInput,
  AssignmentRespondInput,
  AssignmentUpdateInput,
  Comment,
  CommentCreateInput,
  CommentUpdateInput,
  EarlyAccessLeadInput,
  EventCreateInput,
  EventUpdateInput,
  FamilyCreateInput,
  FamilyUpdateInput,
  Group,
  GroupCreateInput,
  GroupUpdateInput,
  NotificationDraftCreateInput,
  NotificationDraftSendInput,
  NotificationDraftUpdateInput,
  PersonCreateInput,
  PersonUpdateInput,
  TaskCreateInput,
  TaskUpdateInput,
  TeamCreateInput,
  TeamUpdateInput,
} from "../../../packages/shared/src/domain.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function parseSignInBody(body: unknown) {
  if (!isRecord(body)) {
    return null;
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (email.length === 0 || password.trim().length === 0) {
    return null;
  }

  return { email, password };
}

export function parseEarlyAccessLead(body: unknown): EarlyAccessLeadInput | null {
  if (!isRecord(body)) {
    return null;
  }

  if (
    !isNonEmptyString(body.name) ||
    !isNonEmptyString(body.churchName) ||
    !isNonEmptyString(body.role) ||
    !isNonEmptyString(body.email) ||
    !isNonEmptyString(body.churchSizeRange) ||
    !isNonEmptyString(body.biggestPain)
  ) {
    return null;
  }

  return {
    name: body.name.trim(),
    churchName: body.churchName.trim(),
    role: body.role.trim(),
    email: body.email.trim().toLowerCase(),
    churchSizeRange: body.churchSizeRange.trim(),
    biggestPain: body.biggestPain.trim(),
  };
}

export function parseAssignmentCreate(body: unknown): AssignmentCreateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const roleName = typeof body.roleName === "string" ? body.roleName.trim() : "";
  const assigneeUserId = body.assigneeUserId;
  const status = body.status;

  if (
    roleName.length === 0 ||
    (assigneeUserId !== null && assigneeUserId !== undefined && typeof assigneeUserId !== "string") ||
    (status !== "pending" && status !== "confirmed" && status !== "unfilled")
  ) {
    return null;
  }

  return {
    roleName,
    assigneeUserId: typeof assigneeUserId === "string" && assigneeUserId.trim().length > 0
      ? assigneeUserId.trim()
      : null,
    status,
  };
}

export function parseAssignmentUpdate(body: unknown): AssignmentUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const status = body.status;
  const assigneeUserId = body.assigneeUserId;

  if (
    (status !== "pending" && status !== "confirmed" && status !== "unfilled") ||
    (assigneeUserId !== null && typeof assigneeUserId !== "string")
  ) {
    return null;
  }

  return { status, assigneeUserId };
}

export function parseAssignmentRespond(body: unknown): AssignmentRespondInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const response = body.response;
  const responderLabel =
    typeof body.responderLabel === "string" ? body.responderLabel.trim() : "";

  if (
    (response !== "confirmed" && response !== "declined") ||
    responderLabel.length === 0
  ) {
    return null;
  }

  return { response, responderLabel };
}

export function parseTaskCreate(body: unknown): TaskCreateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const eventId = body.eventId;
  const dueAt = body.dueAt;

  if (
    title.length === 0 ||
    description.length === 0 ||
    (eventId !== undefined && eventId !== null && typeof eventId !== "string") ||
    (dueAt !== undefined && dueAt !== null && typeof dueAt !== "string")
  ) {
    return null;
  }

  return {
    title,
    description,
    eventId: typeof eventId === "string" && eventId.trim().length > 0 ? eventId.trim() : null,
    dueAt: typeof dueAt === "string" && dueAt.trim().length > 0 ? dueAt.trim() : null,
  };
}

export function parseTaskUpdate(body: unknown): TaskUpdateInput | null {
  const input = parseTaskCreate(body);

  if (!input || !isRecord(body)) {
    return null;
  }

  const status = body.status;

  if (status !== "open" && status !== "blocked" && status !== "done") {
    return null;
  }

  return {
    ...input,
    status,
  };
}

export function parseEventCreate(body: unknown): EventCreateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const teamId = typeof body.teamId === "string" ? body.teamId.trim() : "";
  const startsAt = typeof body.startsAt === "string" ? body.startsAt.trim() : "";
  const endsAt = typeof body.endsAt === "string" ? body.endsAt.trim() : "";
  const location = typeof body.location === "string" ? body.location.trim() : "";
  const notes = typeof body.notes === "string" ? body.notes.trim() : "";

  if (
    title.length === 0 ||
    teamId.length === 0 ||
    startsAt.length === 0 ||
    endsAt.length === 0 ||
    location.length === 0 ||
    notes.length === 0
  ) {
    return null;
  }

  const startDate = new Date(startsAt);
  const endDate = new Date(endsAt);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime()) ||
    endDate.getTime() <= startDate.getTime()
  ) {
    return null;
  }

  return {
    title,
    teamId,
    startsAt: startDate.toISOString(),
    endsAt: endDate.toISOString(),
    location,
    notes,
  };
}

export function parseEventUpdate(body: unknown): EventUpdateInput | null {
  return parseEventCreate(body);
}

export function parseTeamInput(body: unknown): TeamCreateInput | TeamUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";

  return name.length > 0 ? { name } : null;
}

export function parsePersonInput(body: unknown): PersonCreateInput | PersonUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const rawTeamIds = body.teamIds;

  if (
    name.length === 0 ||
    email.length === 0 ||
    phone.length === 0 ||
    !Array.isArray(rawTeamIds) ||
    rawTeamIds.some((item) => typeof item !== "string")
  ) {
    return null;
  }

  const teamIds = rawTeamIds
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (teamIds.length === 0) {
    return null;
  }

  return { name, email, phone, teamIds };
}

/** Parses family create/update payloads and normalizes the primary member. */
export function parseFamilyInput(body: unknown): FamilyCreateInput | FamilyUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const displayName =
    typeof body.displayName === "string" ? body.displayName.trim() : "";
  const primaryPersonId = body.primaryPersonId;
  const rawMemberPersonIds = body.memberPersonIds;

  if (
    displayName.length === 0 ||
    (primaryPersonId !== null && primaryPersonId !== undefined && typeof primaryPersonId !== "string") ||
    !Array.isArray(rawMemberPersonIds) ||
    rawMemberPersonIds.some((item) => typeof item !== "string")
  ) {
    return null;
  }

  const memberPersonIds = rawMemberPersonIds
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  const normalizedPrimaryPersonId =
    typeof primaryPersonId === "string" && primaryPersonId.trim().length > 0
      ? primaryPersonId.trim()
      : null;

  if (
    normalizedPrimaryPersonId &&
    !memberPersonIds.includes(normalizedPrimaryPersonId)
  ) {
    memberPersonIds.unshift(normalizedPrimaryPersonId);
  }

  return {
    displayName,
    primaryPersonId: normalizedPrimaryPersonId,
    memberPersonIds,
  };
}

const groupTypes = [
  "small_group",
  "serving_team",
  "ministry",
  "class",
  "other",
] as const satisfies readonly Group["type"][];

/** Parses groups-lite create/update payloads. */
export function parseGroupInput(body: unknown): GroupCreateInput | GroupUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const type = body.type;
  const rawLeaderPersonIds = body.leaderPersonIds;
  const rawMemberPersonIds = body.memberPersonIds;
  const teamId = body.teamId;

  if (
    name.length === 0 ||
    typeof type !== "string" ||
    !groupTypes.includes(type as Group["type"]) ||
    !Array.isArray(rawLeaderPersonIds) ||
    !Array.isArray(rawMemberPersonIds) ||
    rawLeaderPersonIds.some((item) => typeof item !== "string") ||
    rawMemberPersonIds.some((item) => typeof item !== "string") ||
    (teamId !== null && teamId !== undefined && typeof teamId !== "string")
  ) {
    return null;
  }

  const leaderPersonIds = rawLeaderPersonIds
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  const memberPersonIds = rawMemberPersonIds
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (leaderPersonIds.length === 0 || memberPersonIds.length === 0) {
    return null;
  }

  return {
    name,
    type: type as Group["type"],
    leaderPersonIds,
    memberPersonIds,
    teamId: typeof teamId === "string" && teamId.trim().length > 0
      ? teamId.trim()
      : null,
  };
}

/** Parses contextual comment create payloads. */
export function parseCommentCreate(body: unknown): CommentCreateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const targetType = body.targetType;
  const targetId = typeof body.targetId === "string" ? body.targetId.trim() : "";
  const commentBody = typeof body.body === "string" ? body.body.trim() : "";

  if (
    targetId.length === 0 ||
    commentBody.length === 0 ||
    (
      targetType !== "event" &&
      targetType !== "assignment" &&
      targetType !== "care_action" &&
      targetType !== "person" &&
      targetType !== "group"
    )
  ) {
    return null;
  }

  return {
    targetType: targetType as Comment["targetType"],
    targetId,
    body: commentBody,
  };
}

/** Parses contextual comment update payloads. */
export function parseCommentUpdate(body: unknown): CommentUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const commentBody = typeof body.body === "string" ? body.body.trim() : "";

  return commentBody.length > 0 ? { body: commentBody } : null;
}

export function parseNotificationDraftCreate(body: unknown): NotificationDraftCreateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const targetType = body.targetType;
  const targetId = typeof body.targetId === "string" ? body.targetId.trim() : "";
  const channel = body.channel;
  const audienceLabel =
    typeof body.audienceLabel === "string" ? body.audienceLabel.trim() : "";
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";
  const emailSubject =
    typeof body.emailSubject === "string" ? body.emailSubject.trim() : null;
  const emailBody =
    typeof body.emailBody === "string" ? body.emailBody.trim() : null;
  const smsText = typeof body.smsText === "string" ? body.smsText.trim() : null;
  const messageSubject =
    typeof body.messageSubject === "string" ? body.messageSubject.trim() : null;
  const messageBody =
    typeof body.messageBody === "string" ? body.messageBody.trim() : null;
  const actionLabel = body.actionLabel;
  const actionUrl = body.actionUrl;
  const normalizedChannel =
    typeof channel === "string" &&
    notificationChannels.includes(channel as (typeof notificationChannels)[number])
      ? (channel as (typeof notificationChannels)[number])
      : null;
  const channelHasContent = normalizedChannel
    ? notificationInputHasChannelContent(normalizedChannel, {
        emailBody,
        emailSubject,
        messageBody,
        summary,
        smsText,
      })
    : false;

  if (
    (targetType !== "assignment" && targetType !== "task") ||
    targetId.length === 0 ||
    !normalizedChannel ||
    audienceLabel.length === 0 ||
    summary.length === 0 ||
    !channelHasContent ||
    (actionLabel !== null && actionLabel !== undefined && typeof actionLabel !== "string") ||
    (actionUrl !== null && actionUrl !== undefined && typeof actionUrl !== "string")
  ) {
    return null;
  }

  return {
    targetType,
    targetId,
    channel: normalizedChannel,
    audienceLabel,
    summary,
    messageSubject: normalizedChannel === "email" ? emailSubject : messageSubject,
    messageBody:
      normalizedChannel === "email"
        ? emailBody
        : normalizedChannel === "sms"
          ? smsText
          : messageBody ?? summary,
    emailSubject: normalizedChannel === "email" ? emailSubject : null,
    emailBody: normalizedChannel === "email" ? emailBody : null,
    smsText: normalizedChannel === "sms" ? smsText : null,
    actionLabel: typeof actionLabel === "string" && actionLabel.trim().length > 0
      ? actionLabel.trim()
      : null,
    actionUrl: typeof actionUrl === "string" && actionUrl.trim().length > 0
      ? actionUrl.trim()
      : null,
  };
}

export function parseNotificationDraftUpdate(body: unknown): NotificationDraftUpdateInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const audienceLabel =
    typeof body.audienceLabel === "string" ? body.audienceLabel.trim() : "";
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";
  const emailSubject =
    typeof body.emailSubject === "string" ? body.emailSubject.trim() : null;
  const emailBody =
    typeof body.emailBody === "string" ? body.emailBody.trim() : null;
  const smsText = typeof body.smsText === "string" ? body.smsText.trim() : null;
  const messageSubject =
    typeof body.messageSubject === "string" ? body.messageSubject.trim() : null;
  const messageBody =
    typeof body.messageBody === "string" ? body.messageBody.trim() : null;
  const actionLabel = body.actionLabel;
  const actionUrl = body.actionUrl;

  if (
    audienceLabel.length === 0 ||
    summary.length === 0 ||
    (actionLabel !== null && actionLabel !== undefined && typeof actionLabel !== "string") ||
    (actionUrl !== null && actionUrl !== undefined && typeof actionUrl !== "string")
  ) {
    return null;
  }

  return {
    audienceLabel,
    summary,
    messageSubject,
    messageBody,
    emailSubject,
    emailBody,
    smsText,
    actionLabel: typeof actionLabel === "string" && actionLabel.trim().length > 0
      ? actionLabel.trim()
      : null,
    actionUrl: typeof actionUrl === "string" && actionUrl.trim().length > 0
      ? actionUrl.trim()
      : null,
  };
}

export function parseNotificationDraftSend(body: unknown): NotificationDraftSendInput | null {
  if (!isRecord(body)) {
    return null;
  }

  const actorLabel = typeof body.actorLabel === "string" ? body.actorLabel.trim() : "";

  return actorLabel.length > 0 ? { actorLabel } : null;
}
