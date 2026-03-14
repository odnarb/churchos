import { Router } from "express";

import { notificationChannels } from "../../../../packages/shared/src/domain.js";
import { notificationInputHasChannelContent } from "../notifications/channels.js";

import type {
  AssignmentCreateInput,
  AssignmentRespondInput,
  AssignmentUpdateInput,
  EventCreateInput,
  EventUpdateInput,
  NotificationDraftCreateInput,
  NotificationDraftSendInput,
  NotificationDraftUpdateInput,
  PersonCreateInput,
  PersonUpdateInput,
  TaskCreateInput,
  TaskUpdateInput,
  TeamCreateInput,
  TeamUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createEventRecord,
  createAssignmentRecord,
  createNotificationDraftRecord,
  updateNotificationDraftRecord,
  sendNotificationDraftRecord,
  createPersonRecord,
  createTaskRecord,
  createTeamRecord,
  findEvent,
  getChurchId,
  listActivity,
  listAssignmentsForEvent,
  listAssignmentResponses,
  listEvents,
  listNotificationDrafts,
  listNotificationExecutions,
  listPeople,
  listTasks,
  listTeams,
  testSendNotificationDraftRecord,
  updateAssignmentRecord,
  respondToAssignmentRecord,
  updateEventRecord,
  updatePersonRecord,
  updateTeamRecord,
  updateTaskRecord,
} from "../data/store.js";

export const churchesRouter = Router({ mergeParams: true });

function parseAssignmentCreate(body: unknown): AssignmentCreateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const roleName = typeof candidate.roleName === "string" ? candidate.roleName.trim() : "";
  const assigneeUserId = candidate.assigneeUserId;
  const status = candidate.status;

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

function parseAssignmentUpdate(body: unknown): AssignmentUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const status = candidate.status;
  const assigneeUserId = candidate.assigneeUserId;

  if (
    (status !== "pending" && status !== "confirmed" && status !== "unfilled") ||
    (assigneeUserId !== null && typeof assigneeUserId !== "string")
  ) {
    return null;
  }

  return {
    status,
    assigneeUserId,
  };
}

function parseAssignmentRespond(body: unknown): AssignmentRespondInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const response = candidate.response;
  const responderLabel =
    typeof candidate.responderLabel === "string" ? candidate.responderLabel.trim() : "";

  if (
    (response !== "confirmed" && response !== "declined") ||
    responderLabel.length === 0
  ) {
    return null;
  }

  return {
    response,
    responderLabel,
  };
}

function parseTaskUpdate(body: unknown): TaskUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const title = typeof candidate.title === "string" ? candidate.title.trim() : "";
  const description =
    typeof candidate.description === "string" ? candidate.description.trim() : "";
  const eventId = candidate.eventId;
  const dueAt = candidate.dueAt;
  const status = candidate.status;

  if (
    title.length === 0 ||
    description.length === 0 ||
    status !== "open" && status !== "blocked" && status !== "done" ||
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
    status,
  };
}

function parseTaskCreate(body: unknown): TaskCreateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const title = typeof candidate.title === "string" ? candidate.title.trim() : "";
  const description =
    typeof candidate.description === "string" ? candidate.description.trim() : "";
  const eventId = candidate.eventId;
  const dueAt = candidate.dueAt;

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

function parseEventCreate(body: unknown): EventCreateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const title = typeof candidate.title === "string" ? candidate.title.trim() : "";
  const teamId = typeof candidate.teamId === "string" ? candidate.teamId.trim() : "";
  const startsAt = typeof candidate.startsAt === "string" ? candidate.startsAt.trim() : "";
  const endsAt = typeof candidate.endsAt === "string" ? candidate.endsAt.trim() : "";
  const location = typeof candidate.location === "string" ? candidate.location.trim() : "";
  const notes = typeof candidate.notes === "string" ? candidate.notes.trim() : "";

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

function parseEventUpdate(body: unknown): EventUpdateInput | null {
  return parseEventCreate(body);
}

function parseTeamInput(body: unknown): TeamCreateInput | TeamUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const name = typeof candidate.name === "string" ? candidate.name.trim() : "";

  if (name.length === 0) {
    return null;
  }

  return { name };
}

function parsePersonInput(body: unknown): PersonCreateInput | PersonUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const name = typeof candidate.name === "string" ? candidate.name.trim() : "";
  const email = typeof candidate.email === "string" ? candidate.email.trim() : "";
  const phone = typeof candidate.phone === "string" ? candidate.phone.trim() : "";
  const rawTeamIds = candidate.teamIds;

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

  return {
    name,
    email,
    phone,
    teamIds,
  };
}

function parseNotificationDraftCreate(body: unknown): NotificationDraftCreateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const targetType = candidate.targetType;
  const targetId = typeof candidate.targetId === "string" ? candidate.targetId.trim() : "";
  const channel = candidate.channel;
  const audienceLabel =
    typeof candidate.audienceLabel === "string" ? candidate.audienceLabel.trim() : "";
  const summary = typeof candidate.summary === "string" ? candidate.summary.trim() : "";
  const emailSubject =
    typeof candidate.emailSubject === "string" ? candidate.emailSubject.trim() : null;
  const emailBody =
    typeof candidate.emailBody === "string" ? candidate.emailBody.trim() : null;
  const smsText = typeof candidate.smsText === "string" ? candidate.smsText.trim() : null;
  const messageSubject =
    typeof candidate.messageSubject === "string" ? candidate.messageSubject.trim() : null;
  const messageBody =
    typeof candidate.messageBody === "string" ? candidate.messageBody.trim() : null;
  const actionLabel = candidate.actionLabel;
  const actionUrl = candidate.actionUrl;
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

function parseNotificationDraftSend(body: unknown): NotificationDraftSendInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const actorLabel = typeof candidate.actorLabel === "string" ? candidate.actorLabel.trim() : "";

  if (actorLabel.length === 0) {
    return null;
  }

  return { actorLabel };
}

function parseNotificationDraftUpdate(body: unknown): NotificationDraftUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const audienceLabel =
    typeof candidate.audienceLabel === "string" ? candidate.audienceLabel.trim() : "";
  const summary = typeof candidate.summary === "string" ? candidate.summary.trim() : "";
  const emailSubject =
    typeof candidate.emailSubject === "string" ? candidate.emailSubject.trim() : null;
  const emailBody =
    typeof candidate.emailBody === "string" ? candidate.emailBody.trim() : null;
  const smsText = typeof candidate.smsText === "string" ? candidate.smsText.trim() : null;
  const messageSubject =
    typeof candidate.messageSubject === "string" ? candidate.messageSubject.trim() : null;
  const messageBody =
    typeof candidate.messageBody === "string" ? candidate.messageBody.trim() : null;
  const actionLabel = candidate.actionLabel;
  const actionUrl = candidate.actionUrl;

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

churchesRouter.use(async (req, res, next) => {
  if (req.params.churchId !== (await getChurchId())) {
    res.status(404).json({
      error: "church_not_found",
      message: `No mock church found for ${req.params.churchId}.`,
    });
    return;
  }

  next();
});

churchesRouter.get("/events", async (_req, res) => {
  res.json({ data: await listEvents() });
});

churchesRouter.post("/events", async (req, res) => {
  const input = parseEventCreate(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_event_create" });
    return;
  }

  const event = await createEventRecord(input);

  if (!event) {
    res.status(400).json({ error: "invalid_team_reference" });
    return;
  }

  res.status(201).json({ data: event });
});

churchesRouter.get("/events/:eventId", async (req, res) => {
  const event = await findEvent(req.params.eventId);

  if (!event) {
    res.status(404).json({ error: "event_not_found" });
    return;
  }

  res.json({ data: event });
});

churchesRouter.patch("/events/:eventId", async (req, res) => {
  const input = parseEventUpdate(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_event_update" });
    return;
  }

  const event = await updateEventRecord(req.params.eventId, input);

  if (!event) {
    res.status(404).json({ error: "event_not_found" });
    return;
  }

  res.json({ data: event });
});

churchesRouter.get("/events/:eventId/assignments", async (req, res) => {
  res.json({
    data: await listAssignmentsForEvent(req.params.eventId),
  });
});

churchesRouter.get("/assignment-responses", async (_req, res) => {
  res.json({ data: await listAssignmentResponses() });
});

churchesRouter.post("/events/:eventId/assignments", async (req, res) => {
  const input = parseAssignmentCreate(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_assignment_create" });
    return;
  }

  const peopleIds = new Set((await listPeople()).map((person) => person.id));

  if (input.assigneeUserId && !peopleIds.has(input.assigneeUserId)) {
    res.status(400).json({ error: "invalid_person_reference" });
    return;
  }

  const assignment = await createAssignmentRecord(req.params.eventId, input);

  if (!assignment) {
    res.status(404).json({ error: "event_not_found" });
    return;
  }

  res.status(201).json({ data: assignment });
});

churchesRouter.patch("/events/:eventId/assignments/:assignmentId", async (req, res) => {
  const update = parseAssignmentUpdate(req.body);

  if (!update) {
    res.status(400).json({ error: "invalid_assignment_update" });
    return;
  }

  const peopleIds = new Set((await listPeople()).map((person) => person.id));

  if (update.assigneeUserId && !peopleIds.has(update.assigneeUserId)) {
    res.status(400).json({ error: "invalid_person_reference" });
    return;
  }

  const assignment = await updateAssignmentRecord(
    req.params.eventId,
    req.params.assignmentId,
    update,
  );

  if (!assignment) {
    res.status(404).json({ error: "assignment_not_found" });
    return;
  }

  res.json({ data: assignment });
});

churchesRouter.post("/events/:eventId/assignments/:assignmentId/respond", async (req, res) => {
  const input = parseAssignmentRespond(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_assignment_response" });
    return;
  }

  const result = await respondToAssignmentRecord(
    req.params.eventId,
    req.params.assignmentId,
    input,
  );

  if (!result) {
    res.status(404).json({ error: "assignment_not_found_or_not_respondable" });
    return;
  }

  res.status(201).json({ data: result });
});

churchesRouter.get("/tasks", async (_req, res) => {
  res.json({ data: await listTasks() });
});

churchesRouter.post("/tasks", async (req, res) => {
  const input = parseTaskCreate(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_task_create" });
    return;
  }

  const task = await createTaskRecord(input);

  if (!task) {
    res.status(400).json({ error: "invalid_event_reference" });
    return;
  }

  res.status(201).json({ data: task });
});

churchesRouter.patch("/tasks/:taskId", async (req, res) => {
  const update = parseTaskUpdate(req.body);

  if (!update) {
    res.status(400).json({ error: "invalid_task_update" });
    return;
  }

  if (update.eventId && !(await findEvent(update.eventId))) {
    res.status(400).json({ error: "invalid_event_reference" });
    return;
  }

  const task = await updateTaskRecord(req.params.taskId, update);

  if (!task) {
    res.status(404).json({ error: "task_not_found" });
    return;
  }

  res.json({ data: task });
});

churchesRouter.get("/teams", async (_req, res) => {
  res.json({ data: await listTeams() });
});

churchesRouter.get("/people", async (_req, res) => {
  res.json({ data: await listPeople() });
});

churchesRouter.post("/people", async (req, res) => {
  const input = parsePersonInput(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_person_create" });
    return;
  }

  const teamIds = new Set((await listTeams()).map((team) => team.id));

  if (!input.teamIds.every((teamId) => teamIds.has(teamId))) {
    res.status(400).json({ error: "invalid_team_reference" });
    return;
  }

  const person = await createPersonRecord(input);

  if (!person) {
    res.status(400).json({ error: "invalid_person_create" });
    return;
  }

  res.status(201).json({ data: person });
});

churchesRouter.patch("/people/:personId", async (req, res) => {
  const input = parsePersonInput(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_person_update" });
    return;
  }

  const teamIds = new Set((await listTeams()).map((team) => team.id));

  if (!input.teamIds.every((teamId) => teamIds.has(teamId))) {
    res.status(400).json({ error: "invalid_team_reference" });
    return;
  }

  const person = await updatePersonRecord(req.params.personId, input);

  if (!person) {
    res.status(404).json({ error: "person_not_found" });
    return;
  }

  res.json({ data: person });
});

churchesRouter.post("/teams", async (req, res) => {
  const input = parseTeamInput(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_team_create" });
    return;
  }

  const team = await createTeamRecord(input);

  res.status(201).json({ data: team });
});

churchesRouter.patch("/teams/:teamId", async (req, res) => {
  const input = parseTeamInput(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_team_update" });
    return;
  }

  const team = await updateTeamRecord(req.params.teamId, input);

  if (!team) {
    res.status(404).json({ error: "team_not_found" });
    return;
  }

  res.json({ data: team });
});

churchesRouter.get("/activity", async (_req, res) => {
  res.json({ data: await listActivity() });
});

churchesRouter.get("/notification-drafts", async (_req, res) => {
  res.json({ data: await listNotificationDrafts() });
});

churchesRouter.get("/notification-executions", async (_req, res) => {
  res.json({ data: await listNotificationExecutions() });
});

churchesRouter.post("/notification-drafts", async (req, res) => {
  const input = parseNotificationDraftCreate(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_notification_draft_create" });
    return;
  }

  const draft = await createNotificationDraftRecord(input);

  if (!draft) {
    res.status(400).json({ error: "invalid_notification_target" });
    return;
  }

  res.status(201).json({ data: draft });
});

churchesRouter.patch("/notification-drafts/:draftId", async (req, res) => {
  const input = parseNotificationDraftUpdate(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_notification_draft_update" });
    return;
  }

  const draft = await updateNotificationDraftRecord(req.params.draftId, input);

  if (!draft) {
    res.status(404).json({ error: "notification_draft_not_found" });
    return;
  }

  res.json({ data: draft });
});

churchesRouter.post("/notification-drafts/:draftId/send", async (req, res) => {
  const input = parseNotificationDraftSend(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_notification_send" });
    return;
  }

  const result = await sendNotificationDraftRecord(req.params.draftId, input);

  if (!result) {
    res.status(404).json({ error: "notification_draft_not_found_or_not_sendable" });
    return;
  }

  res.status(201).json({ data: result });
});

churchesRouter.post("/notification-drafts/:draftId/test-send", async (req, res) => {
  const input = parseNotificationDraftSend(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_notification_test_send" });
    return;
  }

  const result = await testSendNotificationDraftRecord(req.params.draftId, input);

  if (!result) {
    res.status(404).json({ error: "notification_draft_not_found_or_not_sendable" });
    return;
  }

  res.status(201).json({ data: result });
});
