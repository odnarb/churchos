import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import type {
  ActivityItem,
  Assignment,
  AssignmentCreateInput,
  AssignmentRespondInput,
  AssignmentResponse,
  AssignmentUpdateInput,
  Comment,
  CommentCreateInput,
  CommentUpdateInput,
  EarlyAccessLead,
  EarlyAccessLeadInput,
  Event,
  EventCreateInput,
  EventUpdateInput,
  Family,
  FamilyCreateInput,
  FamilyUpdateInput,
  Group,
  GroupCreateInput,
  GroupUpdateInput,
  NotificationDraft,
  NotificationDraftCreateInput,
  NotificationDraftSendInput,
  NotificationDraftUpdateInput,
  NotificationExecution,
  Person,
  PersonCreateInput,
  PersonUpdateInput,
  Task,
  TaskCreateInput,
  TaskUpdateInput,
  Team,
  TeamCreateInput,
  TeamUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { createInitialDatabase, type MockDatabase } from "./mock.js";
import {
  getDataStoreMode,
  loadFirestoreDatabase,
  persistFirestoreDatabase,
} from "./storage.js";
import {
  getNotificationChannelAdapter,
  notificationInputHasChannelContent,
} from "../notifications/channels.js";

const repoRootPath = fileURLToPath(new URL("../../../../", import.meta.url));

function getDatabaseFilePath() {
  const configuredPath = process.env.CHURCHOS_MOCK_DB_PATH?.trim();

  return configuredPath && configuredPath.length > 0
    ? resolve(repoRootPath, configuredPath)
    : resolve(repoRootPath, "data/runtime/mock-db.json");
}

let databasePromise: Promise<MockDatabase> | null = null;
let writeChain: Promise<void> = Promise.resolve();

type LegacyNotificationDraftRecord = NotificationDraft & {
  emailSubject?: string | null;
  emailBody?: string | null;
  smsText?: string | null;
  messageSubject?: string | null;
  messageBody?: string | null;
};

type LegacyNotificationExecutionRecord = NotificationExecution & {
  emailSubject?: string | null;
  emailBody?: string | null;
  smsText?: string | null;
  messageSubject?: string | null;
  messageBody?: string | null;
  deliveryTarget?: string | null;
  providerReference?: string | null;
};

function normalizeNotificationDraftRecord(
  record: LegacyNotificationDraftRecord,
): NotificationDraft {
  const legacyBody =
    typeof record.messageBody === "string" && record.messageBody.trim().length > 0
      ? record.messageBody
      : record.summary;

  return {
    ...record,
    messageSubject:
      typeof record.messageSubject === "string"
        ? record.messageSubject
        : typeof record.emailSubject === "string"
          ? record.emailSubject
          : null,
    messageBody:
      typeof record.messageBody === "string" && record.messageBody.trim().length > 0
        ? record.messageBody
        : typeof record.emailBody === "string" && record.emailBody.trim().length > 0
          ? record.emailBody
          : typeof record.smsText === "string" && record.smsText.trim().length > 0
            ? record.smsText
            : legacyBody,
    emailSubject:
      typeof record.emailSubject === "string"
        ? record.emailSubject
        : record.channel === "email"
          ? record.messageSubject ?? null
          : null,
    emailBody:
      typeof record.emailBody === "string" && record.emailBody.trim().length > 0
        ? record.emailBody
        : record.channel === "email"
          ? legacyBody
          : null,
    smsText:
      typeof record.smsText === "string" && record.smsText.trim().length > 0
        ? record.smsText
        : record.channel === "sms"
          ? legacyBody
          : null,
  };
}

function normalizeNotificationExecutionRecord(
  record: LegacyNotificationExecutionRecord,
): NotificationExecution {
  const legacyBody =
    typeof record.messageBody === "string" && record.messageBody.trim().length > 0
      ? record.messageBody
      : record.summary;

  return {
    ...record,
    messageSubject:
      typeof record.messageSubject === "string"
        ? record.messageSubject
        : typeof record.emailSubject === "string"
          ? record.emailSubject
          : null,
    messageBody:
      typeof record.messageBody === "string" && record.messageBody.trim().length > 0
        ? record.messageBody
        : typeof record.emailBody === "string" && record.emailBody.trim().length > 0
          ? record.emailBody
          : typeof record.smsText === "string" && record.smsText.trim().length > 0
            ? record.smsText
            : legacyBody,
    emailSubject:
      typeof record.emailSubject === "string"
        ? record.emailSubject
        : record.channel === "email"
          ? record.messageSubject ?? null
          : null,
    emailBody:
      typeof record.emailBody === "string" && record.emailBody.trim().length > 0
        ? record.emailBody
        : record.channel === "email"
          ? legacyBody
          : null,
    smsText:
      typeof record.smsText === "string" && record.smsText.trim().length > 0
        ? record.smsText
        : record.channel === "sms"
          ? legacyBody
          : null,
    deliveryTarget:
      typeof record.deliveryTarget === "string" && record.deliveryTarget.trim().length > 0
        ? record.deliveryTarget
        : record.audienceLabel,
    status: record.status === "tested" ? "tested" : "sent",
    providerReference:
      typeof record.providerReference === "string" && record.providerReference.trim().length > 0
        ? record.providerReference
        : `mock-${record.channel}-${record.id}`,
  };
}

function ensureDatabaseShape(database: Partial<MockDatabase>): MockDatabase {
  const initial = createInitialDatabase();

  return {
    churchId: database.churchId ?? initial.churchId,
    teams: database.teams ?? initial.teams,
    people: database.people ?? initial.people,
    families: database.families ?? initial.families,
    groups: database.groups ?? initial.groups,
    events: database.events ?? initial.events,
    assignments: database.assignments ?? initial.assignments,
    assignmentResponses: database.assignmentResponses ?? initial.assignmentResponses,
    tasks: database.tasks ?? initial.tasks,
    comments: database.comments ?? initial.comments,
    activity: database.activity ?? initial.activity,
    notificationDrafts: (database.notificationDrafts ?? initial.notificationDrafts)
      .map((item) => normalizeNotificationDraftRecord(item)),
    notificationExecutions: (database.notificationExecutions ?? initial.notificationExecutions)
      .map((item) => normalizeNotificationExecutionRecord(item)),
    earlyAccessLeads: database.earlyAccessLeads ?? initial.earlyAccessLeads,
  };
}

async function persistMockDatabase(database: MockDatabase) {
  const databaseFilePath = getDatabaseFilePath();
  await mkdir(dirname(databaseFilePath), { recursive: true });
  await writeFile(databaseFilePath, JSON.stringify(database, null, 2));
}

async function loadDatabaseFromDisk() {
  try {
    const databaseFilePath = getDatabaseFilePath();
    const raw = await readFile(databaseFilePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<MockDatabase>;

    return ensureDatabaseShape(parsed);
  } catch {
    const initial = createInitialDatabase();
    await persistMockDatabase(initial);

    return initial;
  }
}

async function persistDatabase(database: MockDatabase) {
  if (getDataStoreMode() === "firestore") {
    await persistFirestoreDatabase(database);
    return;
  }

  await persistMockDatabase(database);
}

async function loadDatabaseSnapshot() {
  if (getDataStoreMode() === "firestore") {
    return ensureDatabaseShape(await loadFirestoreDatabase(createInitialDatabase));
  }

  return loadDatabaseFromDisk();
}

export async function getDatabase() {
  if (!databasePromise) {
    databasePromise = loadDatabaseSnapshot();
  }

  const database = ensureDatabaseShape(await databasePromise);

  databasePromise = Promise.resolve(database);

  return database;
}

async function mutateDatabase<T>(updater: (database: MockDatabase) => T | Promise<T>) {
  const database = ensureDatabaseShape(await getDatabase());
  const result = await updater(database);

  databasePromise = Promise.resolve(database);
  writeChain = writeChain.then(() => persistDatabase(database));
  await writeChain;

  return result;
}

function addActivity(database: MockDatabase, message: string, type: string) {
  const activityItem: ActivityItem = {
    id: `activity-${database.activity.length + 1}`,
    churchId: database.churchId,
    type,
    message,
    createdAt: new Date().toISOString(),
  };

  database.activity.unshift(activityItem);
}

function slugifyTeamName(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "team";
}

function createUniqueTeamSlug(database: MockDatabase, baseName: string, currentTeamId?: string) {
  const baseSlug = slugifyTeamName(baseName);
  let suffix = 1;
  let slug = baseSlug;

  while (
    database.teams.some((item) => item.slug === slug && item.id !== currentTeamId)
  ) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  return slug;
}

function normalizeTeamIds(database: MockDatabase, teamIds: string[]) {
  const uniqueTeamIds = [...new Set(teamIds)];

  if (!uniqueTeamIds.every((teamId) => database.teams.some((item) => item.id === teamId))) {
    return null;
  }

  return uniqueTeamIds;
}

function personExists(database: MockDatabase, personId: string | null) {
  if (!personId) {
    return true;
  }

  return database.people.some((item) => item.id === personId);
}

function everyPersonExists(database: MockDatabase, personIds: string[]) {
  return personIds.every((personId) => personExists(database, personId));
}

function normalizePersonIds(database: MockDatabase, personIds: string[]) {
  const uniquePersonIds = [...new Set(personIds)];

  return everyPersonExists(database, uniquePersonIds) ? uniquePersonIds : null;
}

function groupExists(database: MockDatabase, groupId: string | null) {
  if (!groupId) {
    return true;
  }

  return database.groups.some((item) => item.id === groupId);
}

function targetExistsForComment(
  database: MockDatabase,
  input: Pick<CommentCreateInput, "targetId" | "targetType">,
) {
  switch (input.targetType) {
    case "assignment":
      return database.assignments.some((item) => item.id === input.targetId);
    case "care_action":
      return database.tasks.some((item) => item.id === input.targetId);
    case "event":
      return database.events.some((item) => item.id === input.targetId);
    case "group":
      return database.groups.some((item) => item.id === input.targetId);
    case "person":
      return database.people.some((item) => item.id === input.targetId);
  }
}

function slugifyGroupName(value: string) {
  return slugifyTeamName(value);
}

function createUniqueGroupSlug(database: MockDatabase, baseName: string, currentGroupId?: string) {
  const baseSlug = `group-${slugifyGroupName(baseName)}`;
  let suffix = 1;
  let slug = baseSlug;

  while (
    database.groups.some((item) => item.id === slug && item.id !== currentGroupId)
  ) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  return slug;
}

function findLatestAssignmentResponseRecord(
  database: MockDatabase,
  assignmentId: string,
) {
  return (
    database.assignmentResponses.find((item) => item.assignmentId === assignmentId) ?? null
  );
}

function findNotificationPersonId(database: MockDatabase, draft: NotificationDraft) {
  if (draft.targetType === "assignment") {
    const assignment = database.assignments.find((item) => item.id === draft.targetId) ?? null;

    return assignment?.assigneeUserId ?? null;
  }

  const task = database.tasks.find((item) => item.id === draft.targetId) ?? null;

  return task?.ownerUserId ?? null;
}

function resolveNotificationDeliveryTarget(
  database: MockDatabase,
  draft: NotificationDraft,
) {
  const personId = findNotificationPersonId(database, draft);
  const person = personId
    ? database.people.find((item) => item.id === personId) ?? null
    : null;

  return getNotificationChannelAdapter(draft.channel).buildDeliveryTarget(
    person,
    draft.audienceLabel,
  );
}

function createNotificationExecutionRecord(
  database: MockDatabase,
  draft: NotificationDraft,
  input: NotificationDraftSendInput,
  options: {
    deliveryTarget: string;
    status: NotificationExecution["status"];
  },
): NotificationExecution {
  const adapter = getNotificationChannelAdapter(draft.channel);

  return {
    id: `notification-execution-${database.notificationExecutions.length + 1}`,
    churchId: database.churchId,
    draftId: draft.id,
    targetType: draft.targetType,
    targetId: draft.targetId,
    channel: draft.channel,
    audienceLabel: draft.audienceLabel,
    summary: draft.summary,
    messageSubject: adapter.buildMessageSubject(draft),
    messageBody: adapter.buildMessageBody(draft),
    emailSubject: draft.emailSubject,
    emailBody: draft.emailBody,
    smsText: draft.smsText,
    actionLabel: draft.actionLabel,
    actionUrl: draft.actionUrl,
    actorLabel: input.actorLabel,
    deliveryTarget: options.deliveryTarget,
    status: options.status,
    provider: "mock",
    providerReference: `mock-${options.status}-${draft.channel}-${Date.now()}`,
    sentAt: new Date().toISOString(),
  };
}

export async function listPeople() {
  const database = await getDatabase();

  return database.people;
}

export async function createPersonRecord(input: PersonCreateInput) {
  return mutateDatabase((database) => {
    const teamIds = normalizeTeamIds(database, input.teamIds);

    if (!teamIds) {
      return null;
    }

    const now = new Date().toISOString();
    const person: Person = {
      id: `person-${database.people.length + 1}`,
      churchId: database.churchId,
      name: input.name,
      email: input.email,
      phone: input.phone,
      teamIds,
      createdAt: now,
      updatedAt: now,
    };

    database.people.push(person);

    addActivity(database, `${person.name} added to the people directory.`, "person.created");

    return person;
  });
}

export async function updatePersonRecord(personId: string, input: PersonUpdateInput) {
  return mutateDatabase((database) => {
    const person = database.people.find((item) => item.id === personId) ?? null;

    if (!person) {
      return null;
    }

    const teamIds = normalizeTeamIds(database, input.teamIds);

    if (!teamIds) {
      return null;
    }

    person.name = input.name;
    person.email = input.email;
    person.phone = input.phone;
    person.teamIds = teamIds;
    person.updatedAt = new Date().toISOString();

    addActivity(database, `${person.name} directory profile updated.`, "person.updated");

    return person;
  });
}

/** Lists family groupings in the current church snapshot. */
export async function listFamilies() {
  const database = await getDatabase();

  return database.families;
}

/** Finds a family grouping by id. */
export async function findFamily(familyId: string) {
  const database = await getDatabase();

  return database.families.find((item) => item.id === familyId) ?? null;
}

/** Creates a family grouping after validating referenced people. */
export async function createFamilyRecord(input: FamilyCreateInput) {
  return mutateDatabase((database) => {
    const memberPersonIds = normalizePersonIds(database, input.memberPersonIds);

    if (!personExists(database, input.primaryPersonId) || !memberPersonIds) {
      return null;
    }

    const now = new Date().toISOString();
    const family: Family = {
      id: `family-${database.families.length + 1}`,
      churchId: database.churchId,
      displayName: input.displayName,
      primaryPersonId: input.primaryPersonId,
      memberPersonIds,
      createdAt: now,
      updatedAt: now,
    };

    database.families.push(family);

    addActivity(database, `${family.displayName} added to families.`, "family.created");

    return family;
  });
}

/** Updates a family grouping after validating referenced people. */
export async function updateFamilyRecord(familyId: string, input: FamilyUpdateInput) {
  return mutateDatabase((database) => {
    const family = database.families.find((item) => item.id === familyId) ?? null;

    if (!family) {
      return null;
    }

    const memberPersonIds = normalizePersonIds(database, input.memberPersonIds);

    if (!personExists(database, input.primaryPersonId) || !memberPersonIds) {
      return null;
    }

    family.displayName = input.displayName;
    family.primaryPersonId = input.primaryPersonId;
    family.memberPersonIds = memberPersonIds;
    family.updatedAt = new Date().toISOString();

    addActivity(database, `${family.displayName} family record updated.`, "family.updated");

    return family;
  });
}

/** Lists groups-lite records in the current church snapshot. */
export async function listGroups() {
  const database = await getDatabase();

  return database.groups;
}

/** Finds a groups-lite record by id. */
export async function findGroup(groupId: string) {
  const database = await getDatabase();

  return database.groups.find((item) => item.id === groupId) ?? null;
}

/** Creates a groups-lite record after validating people and team references. */
export async function createGroupRecord(input: GroupCreateInput) {
  return mutateDatabase((database) => {
    const leaderPersonIds = normalizePersonIds(database, input.leaderPersonIds);
    const memberPersonIds = normalizePersonIds(database, input.memberPersonIds);

    if (
      !leaderPersonIds ||
      !memberPersonIds ||
      !normalizeTeamIds(database, input.teamId ? [input.teamId] : []) ||
      !input.leaderPersonIds.every((personId) => input.memberPersonIds.includes(personId))
    ) {
      return null;
    }

    const now = new Date().toISOString();
    const group: Group = {
      id: createUniqueGroupSlug(database, input.name),
      churchId: database.churchId,
      teamId: input.teamId,
      name: input.name,
      type: input.type,
      leaderPersonIds,
      memberPersonIds,
      createdAt: now,
      updatedAt: now,
    };

    database.groups.push(group);

    addActivity(database, `${group.name} group added.`, "group.created");

    return group;
  });
}

/** Updates a groups-lite record after validating people and team references. */
export async function updateGroupRecord(groupId: string, input: GroupUpdateInput) {
  return mutateDatabase((database) => {
    const group = database.groups.find((item) => item.id === groupId) ?? null;

    if (!group) {
      return null;
    }

    const leaderPersonIds = normalizePersonIds(database, input.leaderPersonIds);
    const memberPersonIds = normalizePersonIds(database, input.memberPersonIds);

    if (
      !leaderPersonIds ||
      !memberPersonIds ||
      !normalizeTeamIds(database, input.teamId ? [input.teamId] : []) ||
      !input.leaderPersonIds.every((personId) => input.memberPersonIds.includes(personId))
    ) {
      return null;
    }

    group.teamId = input.teamId;
    group.name = input.name;
    group.type = input.type;
    group.leaderPersonIds = leaderPersonIds;
    group.memberPersonIds = memberPersonIds;
    group.updatedAt = new Date().toISOString();

    addActivity(database, `${group.name} group updated.`, "group.updated");

    return group;
  });
}

export async function listEvents() {
  const database = await getDatabase();

  return database.events;
}

export async function createEventRecord(input: EventCreateInput) {
  return mutateDatabase((database) => {
    const team = database.teams.find((item) => item.id === input.teamId) ?? null;

    if (!team) {
      return null;
    }

    const now = new Date().toISOString();
    const event: Event = {
      id: `event-${database.events.length + 1}`,
      churchId: database.churchId,
      teamId: input.teamId,
      title: input.title,
      startsAt: input.startsAt,
      endsAt: input.endsAt,
      location: input.location,
      notes: input.notes,
      ownerUserId: "user-admin-1",
      createdAt: now,
      updatedAt: now,
    };

    database.events.push(event);

    addActivity(database, `${event.title} added to the calendar.`, "event.created");

    return event;
  });
}

export async function findEvent(eventId: string) {
  const database = await getDatabase();

  return database.events.find((item) => item.id === eventId) ?? null;
}

export async function updateEventRecord(eventId: string, input: EventUpdateInput) {
  return mutateDatabase((database) => {
    const event = database.events.find((item) => item.id === eventId) ?? null;

    if (!event) {
      return null;
    }

    const team = database.teams.find((item) => item.id === input.teamId) ?? null;

    if (!team) {
      return null;
    }

    event.teamId = input.teamId;
    event.title = input.title;
    event.startsAt = input.startsAt;
    event.endsAt = input.endsAt;
    event.location = input.location;
    event.notes = input.notes;
    event.updatedAt = new Date().toISOString();

    addActivity(database, `${event.title} event details updated.`, "event.updated");

    return event;
  });
}

export async function listAssignmentsForEvent(eventId: string) {
  const database = await getDatabase();

  return database.assignments.filter((item) => item.eventId === eventId);
}

export async function findAssignment(assignmentId: string) {
  const database = await getDatabase();

  return database.assignments.find((item) => item.id === assignmentId) ?? null;
}

export async function listAssignmentResponses() {
  const database = await getDatabase();

  return database.assignmentResponses;
}

export async function getPublicAssignmentResponseWorkspace(assignmentId: string) {
  const database = await getDatabase();
  const assignment = database.assignments.find((item) => item.id === assignmentId) ?? null;

  if (!assignment) {
    return null;
  }

  const event = database.events.find((item) => item.id === assignment.eventId) ?? null;

  if (!event) {
    return null;
  }

  const team = database.teams.find((item) => item.id === event.teamId) ?? null;
  const assignee = assignment.assigneeUserId
    ? database.people.find((item) => item.id === assignment.assigneeUserId) ?? null
    : null;
  const latestResponse = findLatestAssignmentResponseRecord(database, assignment.id);

  return {
    assignment,
    assignee,
    event,
    latestResponse,
    team,
  };
}

export async function createAssignmentRecord(eventId: string, input: AssignmentCreateInput) {
  return mutateDatabase((database) => {
    const event = database.events.find((item) => item.id === eventId) ?? null;

    if (!event || !personExists(database, input.assigneeUserId)) {
      return null;
    }

    const now = new Date().toISOString();
    const assignment: Assignment = {
      id: `assignment-${database.assignments.length + 1}`,
      churchId: database.churchId,
      eventId,
      roleName: input.roleName,
      assigneeUserId: input.assigneeUserId,
      status: input.status,
      createdAt: now,
      updatedAt: now,
    };

    database.assignments.push(assignment);

    addActivity(
      database,
      `${assignment.roleName} added to the serving plan for ${event.title}.`,
      "assignment.created",
    );

    return assignment;
  });
}

export async function updateAssignmentRecord(
  eventId: string,
  assignmentId: string,
  update: AssignmentUpdateInput,
) {
  return mutateDatabase((database) => {
    const assignment = database.assignments.find(
      (item) => item.eventId === eventId && item.id === assignmentId,
    );

    if (!assignment || !personExists(database, update.assigneeUserId)) {
      return null;
    }

    assignment.status = update.status;
    assignment.assigneeUserId = update.assigneeUserId;
    assignment.updatedAt = new Date().toISOString();

    addActivity(
      database,
      `${assignment.roleName} updated to ${assignment.status} for ${assignment.eventId}.`,
      "assignment.updated",
    );

    return assignment;
  });
}

export async function respondToAssignmentRecord(
  eventId: string,
  assignmentId: string,
  input: AssignmentRespondInput,
) {
  return mutateDatabase((database) => {
    const assignment = database.assignments.find(
      (item) => item.eventId === eventId && item.id === assignmentId,
    ) ?? null;
    const event = database.events.find((item) => item.id === eventId) ?? null;

    if (!assignment || !event) {
      return null;
    }

    if (input.response === "confirmed" && !assignment.assigneeUserId) {
      return null;
    }

    const respondedAt = new Date().toISOString();
    const response: AssignmentResponse = {
      id: `assignment-response-${database.assignmentResponses.length + 1}`,
      churchId: database.churchId,
      eventId,
      assignmentId,
      response: input.response,
      responderLabel: input.responderLabel,
      respondedAt,
    };

    assignment.status = input.response === "confirmed" ? "confirmed" : "unfilled";
    assignment.assigneeUserId = input.response === "confirmed" ? assignment.assigneeUserId : null;
    assignment.updatedAt = respondedAt;

    database.assignmentResponses.unshift(response);

    addActivity(
      database,
      input.response === "confirmed"
        ? `${assignment.roleName} confirmed for ${event.title} by ${input.responderLabel}.`
        : `${assignment.roleName} declined for ${event.title} by ${input.responderLabel}.`,
      input.response === "confirmed" ? "assignment.confirmed" : "assignment.declined",
    );

    return {
      assignment,
      response,
    };
  });
}

export async function respondToAssignmentById(
  assignmentId: string,
  input: AssignmentRespondInput,
) {
  return mutateDatabase((database) => {
    const assignment = database.assignments.find((item) => item.id === assignmentId) ?? null;
    const event = assignment
      ? database.events.find((item) => item.id === assignment.eventId) ?? null
      : null;

    if (!assignment || !event) {
      return null;
    }

    if (input.response === "confirmed" && !assignment.assigneeUserId) {
      return null;
    }

    const respondedAt = new Date().toISOString();
    const response: AssignmentResponse = {
      id: `assignment-response-${database.assignmentResponses.length + 1}`,
      churchId: database.churchId,
      eventId: assignment.eventId,
      assignmentId: assignment.id,
      response: input.response,
      responderLabel: input.responderLabel,
      respondedAt,
    };

    assignment.status = input.response === "confirmed" ? "confirmed" : "unfilled";
    assignment.assigneeUserId = input.response === "confirmed" ? assignment.assigneeUserId : null;
    assignment.updatedAt = respondedAt;

    database.assignmentResponses.unshift(response);

    addActivity(
      database,
      input.response === "confirmed"
        ? `${assignment.roleName} confirmed for ${event.title} by ${input.responderLabel}.`
        : `${assignment.roleName} declined for ${event.title} by ${input.responderLabel}.`,
      input.response === "confirmed" ? "assignment.confirmed" : "assignment.declined",
    );

    return {
      assignment,
      response,
    };
  });
}

export async function listTasks() {
  const database = await getDatabase();

  return database.tasks;
}

export async function createTaskRecord(input: TaskCreateInput) {
  return mutateDatabase((database) => {
    const event = input.eventId
      ? database.events.find((item) => item.id === input.eventId) ?? null
      : null;

    if (input.eventId && !event) {
      return null;
    }

    const now = new Date().toISOString();
    const task: Task = {
      id: `task-${database.tasks.length + 1}`,
      churchId: database.churchId,
      teamId: event?.teamId ?? null,
      eventId: input.eventId,
      title: input.title,
      description: input.description,
      ownerUserId: "user-admin-1",
      dueAt: input.dueAt,
      status: "open",
      createdAt: now,
      updatedAt: now,
    };

    database.tasks.unshift(task);

    addActivity(database, `${task.title} added to the follow-up queue.`, "task.created");

    return task;
  });
}

export async function updateTaskRecord(taskId: string, update: TaskUpdateInput) {
  return mutateDatabase((database) => {
    const task = database.tasks.find((item) => item.id === taskId);

    if (!task) {
      return null;
    }

    const event = update.eventId
      ? database.events.find((item) => item.id === update.eventId) ?? null
      : null;

    task.title = update.title;
    task.description = update.description;
    task.eventId = update.eventId;
    task.teamId = event?.teamId ?? null;
    task.dueAt = update.dueAt;
    task.status = update.status;
    task.updatedAt = new Date().toISOString();

    addActivity(database, `${task.title} updated. Status is now ${task.status}.`, "task.updated");

    return task;
  });
}

/** Finds a care action/task by id. */
export async function findTask(taskId: string) {
  const database = await getDatabase();

  return database.tasks.find((item) => item.id === taskId) ?? null;
}

export async function listTeams() {
  const database = await getDatabase();

  return database.teams;
}

export async function createTeamRecord(input: TeamCreateInput) {
  return mutateDatabase((database) => {
    const now = new Date().toISOString();
    const slug = createUniqueTeamSlug(database, input.name);
    const team: Team = {
      id: slug,
      churchId: database.churchId,
      name: input.name,
      slug,
      createdAt: now,
    };

    database.teams.push(team);

    addActivity(database, `${team.name} team added.`, "team.created");

    return team;
  });
}

export async function updateTeamRecord(teamId: string, input: TeamUpdateInput) {
  return mutateDatabase((database) => {
    const team = database.teams.find((item) => item.id === teamId) ?? null;

    if (!team) {
      return null;
    }

    team.name = input.name;
    team.slug = createUniqueTeamSlug(database, input.name, team.id);

    addActivity(database, `${team.name} team updated.`, "team.updated");

    return team;
  });
}

export async function listActivity() {
  const database = await getDatabase();

  return database.activity;
}

/** Lists contextual comments, optionally filtered by target. */
export async function listComments(filters: {
  targetId?: string;
  targetType?: Comment["targetType"];
} = {}) {
  const database = await getDatabase();

  return database.comments.filter((item) => {
    if (filters.targetType && item.targetType !== filters.targetType) {
      return false;
    }

    if (filters.targetId && item.targetId !== filters.targetId) {
      return false;
    }

    return true;
  });
}

/** Creates a contextual comment after validating the target record. */
export async function createCommentRecord(input: CommentCreateInput) {
  return mutateDatabase((database) => {
    if (!targetExistsForComment(database, input)) {
      return null;
    }

    const now = new Date().toISOString();
    const comment: Comment = {
      id: `comment-${database.comments.length + 1}`,
      churchId: database.churchId,
      targetType: input.targetType,
      targetId: input.targetId,
      authorUserId: "user-admin-1",
      body: input.body,
      createdAt: now,
      updatedAt: now,
    };

    database.comments.unshift(comment);

    addActivity(database, `Comment added to ${comment.targetType}.`, "comment.created");

    return comment;
  });
}

/** Updates the body of a contextual comment. */
export async function updateCommentRecord(
  commentId: string,
  input: CommentUpdateInput,
) {
  return mutateDatabase((database) => {
    const comment = database.comments.find((item) => item.id === commentId) ?? null;

    if (!comment) {
      return null;
    }

    comment.body = input.body;
    comment.updatedAt = new Date().toISOString();

    addActivity(database, `Comment updated on ${comment.targetType}.`, "comment.updated");

    return comment;
  });
}

export async function listNotificationDrafts() {
  const database = await getDatabase();

  return database.notificationDrafts;
}

export async function listNotificationExecutions() {
  const database = await getDatabase();

  return database.notificationExecutions;
}

export async function createNotificationDraftRecord(input: NotificationDraftCreateInput) {
  return mutateDatabase((database) => {
    const targetExists =
      input.targetType === "assignment"
        ? database.assignments.some((item) => item.id === input.targetId)
        : database.tasks.some((item) => item.id === input.targetId);

    if (!targetExists) {
      return null;
    }

    const draft: NotificationDraft = {
      id: `notification-${database.notificationDrafts.length + 1}`,
      churchId: database.churchId,
      targetType: input.targetType,
      targetId: input.targetId,
      channel: input.channel,
      audienceLabel: input.audienceLabel,
      summary: input.summary,
      messageSubject: input.messageSubject ?? null,
      messageBody: input.messageBody ?? input.emailBody ?? input.smsText ?? input.summary,
      emailSubject: input.emailSubject,
      emailBody: input.emailBody,
      smsText: input.smsText,
      actionLabel: input.actionLabel,
      actionUrl: input.actionUrl,
      status: "prepared",
      createdAt: new Date().toISOString(),
    };

    database.notificationDrafts.unshift(draft);

    addActivity(
      database,
      `Notification draft prepared for ${draft.audienceLabel}.`,
      "notification.prepared",
    );

    return draft;
  });
}

export async function updateNotificationDraftRecord(
  draftId: string,
  input: NotificationDraftUpdateInput,
) {
  return mutateDatabase((database) => {
    const draft = database.notificationDrafts.find((item) => item.id === draftId) ?? null;

    if (!draft || draft.status !== "prepared") {
      return null;
    }

    const hasChannelContent = notificationInputHasChannelContent(draft.channel, {
      emailBody: input.emailBody,
      emailSubject: input.emailSubject,
      messageBody: input.messageBody ?? draft.messageBody ?? null,
      summary: input.summary,
      smsText: input.smsText,
    });

    if (!hasChannelContent) {
      return null;
    }

    draft.audienceLabel = input.audienceLabel;
    draft.summary = input.summary;
    draft.messageSubject = input.messageSubject ?? draft.messageSubject ?? null;
    draft.messageBody =
      draft.channel === "email"
        ? input.emailBody
        : draft.channel === "sms"
          ? input.smsText
          : input.messageBody ?? draft.messageBody ?? input.summary;
    draft.emailSubject = draft.channel === "email" ? input.emailSubject : null;
    draft.emailBody = draft.channel === "email" ? input.emailBody : null;
    draft.smsText = draft.channel === "sms" ? input.smsText : null;
    draft.actionLabel = input.actionLabel;
    draft.actionUrl = input.actionUrl;

    addActivity(
      database,
      `Notification draft updated for ${draft.audienceLabel}.`,
      "notification.updated",
    );

    return draft;
  });
}

export async function sendNotificationDraftRecord(
  draftId: string,
  input: NotificationDraftSendInput,
) {
  return mutateDatabase((database) => {
    const draft = database.notificationDrafts.find((item) => item.id === draftId) ?? null;

    if (!draft || draft.status !== "prepared") {
      return null;
    }

    draft.status = "sent";
    const deliveryTarget = resolveNotificationDeliveryTarget(database, draft);
    const execution = createNotificationExecutionRecord(database, draft, input, {
      deliveryTarget,
      status: "sent",
    });

    database.notificationExecutions.unshift(execution);

    addActivity(
      database,
      `Notification sent to ${draft.audienceLabel} by ${input.actorLabel}.`,
      "notification.sent",
    );

    return {
      draft,
      execution,
    };
  });
}

export async function testSendNotificationDraftRecord(
  draftId: string,
  input: NotificationDraftSendInput,
) {
  return mutateDatabase((database) => {
    const draft = database.notificationDrafts.find((item) => item.id === draftId) ?? null;

    if (!draft || draft.status !== "prepared") {
      return null;
    }

    const execution = createNotificationExecutionRecord(database, draft, input, {
      deliveryTarget: `Operator test inbox for ${input.actorLabel}`,
      status: "tested",
    });

    database.notificationExecutions.unshift(execution);

    addActivity(
      database,
      `Notification test sent by ${input.actorLabel} for ${draft.audienceLabel}.`,
      "notification.tested",
    );

    return {
      draft,
      execution,
    };
  });
}

export async function listEarlyAccessLeads() {
  const database = await getDatabase();

  return database.earlyAccessLeads;
}

export async function createEarlyAccessLeadRecord(input: EarlyAccessLeadInput) {
  return mutateDatabase((database) => {
    const lead: EarlyAccessLead = {
      id: `lead-${database.earlyAccessLeads.length + 1}`,
      createdAt: new Date().toISOString(),
      source: "landing-page",
      ...input,
    };

    database.earlyAccessLeads.push(lead);

    return lead;
  });
}

export async function getChurchId() {
  const database = await getDatabase();

  return database.churchId;
}

export function resetDataStoreForTests() {
  databasePromise = null;
  writeChain = Promise.resolve();
}

export { getDatabaseFilePath };
