import type {
  Assignment,
  AssignmentCreateInput,
  AssignmentRespondInput,
  AssignmentResponse,
  AssignmentUpdateInput,
  Comment,
  EarlyAccessLead,
  EarlyAccessLeadInput,
  Event,
  EventCreateInput,
  EventUpdateInput,
  Family,
  Group,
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

import {
  demoActivity,
  demoChurchId,
  demoDashboardData,
  type ActivityItem,
  type DashboardData,
} from "./demoData";

const apiBaseUrl = "http://localhost:4000";
export { apiBaseUrl };

async function apiFetch(path: string, init?: RequestInit) {
  return fetch(`${apiBaseUrl}${path}`, {
    credentials: "include",
    ...init,
  });
}

async function getJson<T>(path: string): Promise<T> {
  const response = await apiFetch(path);

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function loadDashboardData(): Promise<DashboardData> {
  try {
    const [
      notificationDrafts,
      notificationExecutions,
      assignmentResponseFeed,
      events,
      tasks,
      teams,
      people,
      families,
      groups,
      comments,
      activity,
    ] = await Promise.all([
      getJson<{ data: NotificationDraft[] }>(
        `/churches/${demoChurchId}/notification-drafts`,
      ),
      getJson<{ data: NotificationExecution[] }>(
        `/churches/${demoChurchId}/notification-executions`,
      ),
      getJson<{ data: AssignmentResponse[] }>(
        `/churches/${demoChurchId}/assignment-responses`,
      ),
      getJson<{ data: Event[] }>(`/churches/${demoChurchId}/events`),
      getJson<{ data: Task[] }>(`/churches/${demoChurchId}/tasks`),
      getJson<{ data: Team[] }>(`/churches/${demoChurchId}/teams`),
      getJson<{ data: Person[] }>(`/churches/${demoChurchId}/people`),
      getJson<{ data: Family[] }>(`/churches/${demoChurchId}/families`),
      getJson<{ data: Group[] }>(`/churches/${demoChurchId}/groups`),
      getJson<{ data: Comment[] }>(`/churches/${demoChurchId}/comments`),
      getJson<{ data: ActivityItem[] }>(`/churches/${demoChurchId}/activity`),
    ]);

    const assignmentFetches = await Promise.all(
      events.data.map((event) =>
        getJson<{ data: Assignment[] }>(
          `/churches/${demoChurchId}/events/${event.id}/assignments`,
        ),
      ),
    );

    return {
      source: "mock-api",
      events: events.data,
      assignments: assignmentFetches.flatMap((response) => response.data),
      assignmentResponses: assignmentResponseFeed.data,
      tasks: tasks.data,
      teams: teams.data,
      people: people.data,
      families: families.data,
      groups: groups.data,
      comments: comments.data,
      activity: activity.data ?? demoActivity,
      notificationDrafts: notificationDrafts.data,
      notificationExecutions: notificationExecutions.data,
    };
  } catch {
    return demoDashboardData;
  }
}

export interface EventWorkspaceData extends DashboardData {
  event: Event | null;
  assignmentsForEvent: Assignment[];
  assignmentResponsesForEvent: AssignmentResponse[];
  tasksForEvent: Task[];
  team: Team | null;
}

export interface PublicAssignmentResponseWorkspace {
  assignment: Assignment;
  assignee: Person | null;
  event: Event;
  latestResponse: AssignmentResponse | null;
  team: Team | null;
}

export async function loadEventWorkspace(eventId: string): Promise<EventWorkspaceData> {
  const dashboard = await loadDashboardData();
  const event = dashboard.events.find((item) => item.id === eventId) ?? null;
  const assignmentsForEvent = dashboard.assignments.filter((item) => item.eventId === eventId);
  const assignmentResponsesForEvent = dashboard.assignmentResponses.filter(
    (item) => item.eventId === eventId,
  );
  const tasksForEvent = dashboard.tasks.filter((item) => item.eventId === eventId);
  const team = event
    ? dashboard.teams.find((item) => item.id === event.teamId) ?? null
    : null;

  return {
    ...dashboard,
    event,
    assignmentsForEvent,
    assignmentResponsesForEvent,
    tasksForEvent,
    team,
  };
}

export async function submitEarlyAccessLead(
  payload: EarlyAccessLeadInput,
): Promise<{ source: "mock-api" | "local-fallback"; lead: EarlyAccessLead }> {
  try {
    const response = await apiFetch("/early-access", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: EarlyAccessLead };

    return {
      source: "mock-api",
      lead: result.data,
    };
  } catch {
    return {
      source: "local-fallback",
      lead: {
        id: "local-fallback",
        createdAt: new Date().toISOString(),
        source: "landing-page",
        ...payload,
      },
    };
  }
}

export async function updateAssignment(
  eventId: string,
  assignmentId: string,
  payload: AssignmentUpdateInput,
): Promise<{ source: "mock-api" | "local-fallback"; assignment: Assignment }> {
  try {
    const response = await apiFetch(
      `/churches/${demoChurchId}/events/${eventId}/assignments/${assignmentId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Assignment };

    return {
      source: "mock-api",
      assignment: result.data,
    };
  } catch {
    return {
      source: "local-fallback",
      assignment: {
        ...(demoDashboardData.assignments.find((item) => item.id === assignmentId) ?? {
          id: assignmentId,
          churchId: demoChurchId,
          eventId,
          roleName: "Role",
          assigneeUserId: null,
          status: payload.status,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
        ...payload,
        updatedAt: new Date().toISOString(),
      },
    };
  }
}

export async function createAssignment(
  eventId: string,
  payload: AssignmentCreateInput,
): Promise<{ source: "mock-api" | "local-fallback"; assignment: Assignment }> {
  try {
    const response = await apiFetch(
      `/churches/${demoChurchId}/events/${eventId}/assignments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Assignment };

    return {
      source: "mock-api",
      assignment: result.data,
    };
  } catch {
    const now = new Date().toISOString();

    return {
      source: "local-fallback",
      assignment: {
        id: `local-assignment-${Date.now()}`,
        churchId: demoChurchId,
        eventId,
        roleName: payload.roleName,
        assigneeUserId: payload.assigneeUserId,
        status: payload.status,
        createdAt: now,
        updatedAt: now,
      },
    };
  }
}

export async function respondToAssignment(
  eventId: string,
  assignmentId: string,
  payload: AssignmentRespondInput,
): Promise<{
  source: "mock-api" | "local-fallback";
  assignment: Assignment;
  response: AssignmentResponse;
}> {
  try {
    const response = await apiFetch(
      `/churches/${demoChurchId}/events/${eventId}/assignments/${assignmentId}/respond`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as {
      data: { assignment: Assignment; response: AssignmentResponse };
    };

    return {
      source: "mock-api",
      assignment: result.data.assignment,
      response: result.data.response,
    };
  } catch {
    const currentAssignment =
      demoDashboardData.assignments.find((item) => item.id === assignmentId) ?? null;

    if (!currentAssignment) {
      throw new Error("Assignment not found.");
    }

    const respondedAt = new Date().toISOString();
    const assignment: Assignment = {
      ...currentAssignment,
      assigneeUserId:
        payload.response === "confirmed" ? currentAssignment.assigneeUserId : null,
      status: payload.response === "confirmed" ? "confirmed" : "unfilled",
      updatedAt: respondedAt,
    };

    return {
      source: "local-fallback",
      assignment,
      response: {
        id: `local-assignment-response-${Date.now()}`,
        churchId: assignment.churchId,
        eventId,
        assignmentId,
        response: payload.response,
        responderLabel: payload.responderLabel,
        respondedAt,
      },
    };
  }
}

export async function loadPublicAssignmentResponseWorkspace(
  assignmentId: string,
): Promise<PublicAssignmentResponseWorkspace | null> {
  try {
    const result = await getJson<{ data: PublicAssignmentResponseWorkspace }>(
      `/public/assignments/${assignmentId}`,
    );

    return result.data;
  } catch {
    const assignment = demoDashboardData.assignments.find((item) => item.id === assignmentId) ?? null;

    if (!assignment) {
      return null;
    }

    const event = demoDashboardData.events.find((item) => item.id === assignment.eventId) ?? null;

    if (!event) {
      return null;
    }

    return {
      assignment,
      assignee: assignment.assigneeUserId
        ? demoDashboardData.people.find((item) => item.id === assignment.assigneeUserId) ?? null
        : null,
      event,
      latestResponse:
        demoDashboardData.assignmentResponses.find((item) => item.assignmentId === assignmentId) ??
        null,
      team: demoDashboardData.teams.find((item) => item.id === event.teamId) ?? null,
    };
  }
}

export async function respondToAssignmentPublic(
  assignmentId: string,
  payload: AssignmentRespondInput,
): Promise<{
  source: "mock-api" | "local-fallback";
  assignment: Assignment;
  response: AssignmentResponse;
}> {
  try {
    const response = await apiFetch(`/public/assignments/${assignmentId}/respond`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as {
      data: { assignment: Assignment; response: AssignmentResponse };
    };

    return {
      source: "mock-api",
      assignment: result.data.assignment,
      response: result.data.response,
    };
  } catch {
    const currentAssignment =
      demoDashboardData.assignments.find((item) => item.id === assignmentId) ?? null;

    if (!currentAssignment) {
      throw new Error("Assignment not found.");
    }

    const respondedAt = new Date().toISOString();
    const assignment: Assignment = {
      ...currentAssignment,
      assigneeUserId:
        payload.response === "confirmed" ? currentAssignment.assigneeUserId : null,
      status: payload.response === "confirmed" ? "confirmed" : "unfilled",
      updatedAt: respondedAt,
    };

    return {
      source: "local-fallback",
      assignment,
      response: {
        id: `local-public-assignment-response-${Date.now()}`,
        churchId: assignment.churchId,
        eventId: assignment.eventId,
        assignmentId: assignment.id,
        response: payload.response,
        responderLabel: payload.responderLabel,
        respondedAt,
      },
    };
  }
}

export async function updateTask(
  taskId: string,
  payload: TaskUpdateInput,
): Promise<{ source: "mock-api" | "local-fallback"; task: Task }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/tasks/${taskId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Task };

    return {
      source: "mock-api",
      task: result.data,
    };
  } catch {
    return {
      source: "local-fallback",
      task: {
        ...(demoDashboardData.tasks.find((item) => item.id === taskId) ?? {
          id: taskId,
          churchId: demoChurchId,
          teamId: null,
          eventId: null,
          title: "Task",
          description: "",
          ownerUserId: "user-local",
          dueAt: null,
          status: payload.status,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
        ...payload,
        teamId: payload.eventId
          ? demoDashboardData.events.find((item) => item.id === payload.eventId)?.teamId ?? null
          : null,
        updatedAt: new Date().toISOString(),
      },
    };
  }
}

export async function createTask(
  payload: TaskCreateInput,
): Promise<{ source: "mock-api" | "local-fallback"; task: Task }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Task };

    return {
      source: "mock-api",
      task: result.data,
    };
  } catch {
    const relatedEvent = payload.eventId
      ? demoDashboardData.events.find((item) => item.id === payload.eventId) ?? null
      : null;
    const now = new Date().toISOString();

    return {
      source: "local-fallback",
      task: {
        id: `local-task-${Date.now()}`,
        churchId: demoChurchId,
        teamId: relatedEvent?.teamId ?? null,
        eventId: payload.eventId,
        title: payload.title,
        description: payload.description,
        ownerUserId: "user-local",
        dueAt: payload.dueAt,
        status: "open",
        createdAt: now,
        updatedAt: now,
      },
    };
  }
}

export async function createEvent(
  payload: EventCreateInput,
): Promise<{ source: "mock-api" | "local-fallback"; event: Event }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Event };

    return {
      source: "mock-api",
      event: result.data,
    };
  } catch {
    const now = new Date().toISOString();

    return {
      source: "local-fallback",
      event: {
        id: `local-event-${Date.now()}`,
        churchId: demoChurchId,
        teamId: payload.teamId,
        title: payload.title,
        startsAt: payload.startsAt,
        endsAt: payload.endsAt,
        location: payload.location,
        notes: payload.notes,
        ownerUserId: "user-local",
        createdAt: now,
        updatedAt: now,
      },
    };
  }
}

export async function updateEvent(
  eventId: string,
  payload: EventUpdateInput,
): Promise<{ source: "mock-api" | "local-fallback"; event: Event }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/events/${eventId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Event };

    return {
      source: "mock-api",
      event: result.data,
    };
  } catch {
    return {
      source: "local-fallback",
      event: {
        ...(demoDashboardData.events.find((item) => item.id === eventId) ?? {
          id: eventId,
          churchId: demoChurchId,
          ownerUserId: "user-local",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
        ...payload,
        updatedAt: new Date().toISOString(),
      } as Event,
    };
  }
}

export async function createTeam(
  payload: TeamCreateInput,
): Promise<{ source: "mock-api" | "local-fallback"; team: Team }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/teams`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Team };

    return {
      source: "mock-api",
      team: result.data,
    };
  } catch {
    const slug = payload.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `team-${Date.now()}`;

    return {
      source: "local-fallback",
      team: {
        id: slug,
        churchId: demoChurchId,
        name: payload.name,
        slug,
        createdAt: new Date().toISOString(),
      },
    };
  }
}

export async function updateTeam(
  teamId: string,
  payload: TeamUpdateInput,
): Promise<{ source: "mock-api" | "local-fallback"; team: Team }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/teams/${teamId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Team };

    return {
      source: "mock-api",
      team: result.data,
    };
  } catch {
    const slug = payload.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || teamId;

    return {
      source: "local-fallback",
      team: {
        ...(demoDashboardData.teams.find((item) => item.id === teamId) ?? {
          id: teamId,
          churchId: demoChurchId,
          createdAt: new Date().toISOString(),
        }),
        name: payload.name,
        slug,
      } as Team,
    };
  }
}

export async function createPerson(
  payload: PersonCreateInput,
): Promise<{ source: "mock-api" | "local-fallback"; person: Person }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/people`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Person };

    return {
      source: "mock-api",
      person: result.data,
    };
  } catch {
    const now = new Date().toISOString();

    return {
      source: "local-fallback",
      person: {
        id: `local-person-${Date.now()}`,
        churchId: demoChurchId,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        teamIds: payload.teamIds,
        createdAt: now,
        updatedAt: now,
      },
    };
  }
}

export async function updatePerson(
  personId: string,
  payload: PersonUpdateInput,
): Promise<{ source: "mock-api" | "local-fallback"; person: Person }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/people/${personId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: Person };

    return {
      source: "mock-api",
      person: result.data,
    };
  } catch {
    return {
      source: "local-fallback",
      person: {
        ...(demoDashboardData.people.find((item) => item.id === personId) ?? {
          id: personId,
          churchId: demoChurchId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        teamIds: payload.teamIds,
        updatedAt: new Date().toISOString(),
      } as Person,
    };
  }
}

export async function createNotificationDraft(
  payload: NotificationDraftCreateInput,
): Promise<{ source: "mock-api" | "local-fallback"; draft: NotificationDraft }> {
  try {
    const response = await apiFetch(`/churches/${demoChurchId}/notification-drafts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: NotificationDraft };

    return {
      source: "mock-api",
      draft: result.data,
    };
  } catch {
    return {
      source: "local-fallback",
      draft: {
        id: `local-notification-${Date.now()}`,
        churchId: demoChurchId,
        targetType: payload.targetType,
        targetId: payload.targetId,
        channel: payload.channel,
        audienceLabel: payload.audienceLabel,
        summary: payload.summary,
        messageSubject: payload.messageSubject ?? null,
        messageBody: payload.messageBody ?? payload.emailBody ?? payload.smsText ?? payload.summary,
        emailSubject: payload.emailSubject,
        emailBody: payload.emailBody,
        smsText: payload.smsText,
        actionLabel: payload.actionLabel,
        actionUrl: payload.actionUrl,
        status: "prepared",
        createdAt: new Date().toISOString(),
      },
    };
  }
}

export async function updateNotificationDraft(
  draftId: string,
  payload: NotificationDraftUpdateInput,
): Promise<{ source: "mock-api" | "local-fallback"; draft: NotificationDraft }> {
  try {
    const response = await apiFetch(
      `/churches/${demoChurchId}/notification-drafts/${draftId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as { data: NotificationDraft };

    return {
      source: "mock-api",
      draft: result.data,
    };
  } catch {
    const currentDraft =
      demoDashboardData.notificationDrafts.find((item) => item.id === draftId) ?? null;

    if (!currentDraft) {
      throw new Error("Notification draft not found.");
    }

    return {
      source: "local-fallback",
      draft: {
        ...currentDraft,
        audienceLabel: payload.audienceLabel,
        summary: payload.summary,
        messageSubject: payload.messageSubject ?? currentDraft.messageSubject ?? null,
        messageBody:
          payload.messageBody ??
          (currentDraft.channel === "email"
            ? payload.emailBody
            : currentDraft.channel === "sms"
              ? payload.smsText
              : currentDraft.messageBody) ??
          payload.summary,
        emailSubject: currentDraft.channel === "email" ? payload.emailSubject : null,
        emailBody: currentDraft.channel === "email" ? payload.emailBody : null,
        smsText: currentDraft.channel === "sms" ? payload.smsText : null,
        actionLabel: payload.actionLabel,
        actionUrl: payload.actionUrl,
      },
    };
  }
}

export async function sendNotificationDraft(
  draftId: string,
  payload: NotificationDraftSendInput,
): Promise<{
  source: "mock-api" | "local-fallback";
  draft: NotificationDraft;
  execution: NotificationExecution;
}> {
  try {
    const response = await apiFetch(
      `/churches/${demoChurchId}/notification-drafts/${draftId}/send`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as {
      data: { draft: NotificationDraft; execution: NotificationExecution };
    };

    return {
      source: "mock-api",
      draft: result.data.draft,
      execution: result.data.execution,
    };
  } catch {
    const currentDraft =
      demoDashboardData.notificationDrafts.find((item) => item.id === draftId) ?? null;

    if (!currentDraft) {
      throw new Error("Notification draft not found.");
    }

    const draft: NotificationDraft = {
      ...currentDraft,
      messageSubject: currentDraft.messageSubject ?? null,
      messageBody:
        currentDraft.messageBody ??
        currentDraft.emailBody ??
        currentDraft.smsText ??
        currentDraft.summary,
      status: "sent",
    };

    return {
      source: "local-fallback",
      draft,
      execution: {
        id: `local-notification-execution-${Date.now()}`,
        churchId: demoChurchId,
        draftId: draft.id,
        targetType: draft.targetType,
        targetId: draft.targetId,
        channel: draft.channel,
        audienceLabel: draft.audienceLabel,
        summary: draft.summary,
        messageSubject: draft.messageSubject ?? null,
        messageBody: draft.messageBody ?? draft.emailBody ?? draft.smsText ?? draft.summary,
        emailSubject: draft.emailSubject,
        emailBody: draft.emailBody,
        smsText: draft.smsText,
        actionLabel: draft.actionLabel,
        actionUrl: draft.actionUrl,
        actorLabel: payload.actorLabel,
        deliveryTarget: draft.audienceLabel,
        status: "sent",
        provider: "mock",
        providerReference: `mock-${draft.channel}-${Date.now()}`,
        sentAt: new Date().toISOString(),
      },
    };
  }
}

export async function testSendNotificationDraft(
  draftId: string,
  payload: NotificationDraftSendInput,
): Promise<{
  source: "mock-api" | "local-fallback";
  draft: NotificationDraft;
  execution: NotificationExecution;
}> {
  try {
    const response = await apiFetch(
      `/churches/${demoChurchId}/notification-drafts/${draftId}/test-send`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const result = (await response.json()) as {
      data: { draft: NotificationDraft; execution: NotificationExecution };
    };

    return {
      source: "mock-api",
      draft: result.data.draft,
      execution: result.data.execution,
    };
  } catch {
    const currentDraft =
      demoDashboardData.notificationDrafts.find((item) => item.id === draftId) ?? null;

    if (!currentDraft) {
      throw new Error("Notification draft not found.");
    }

    return {
      source: "local-fallback",
      draft: {
        ...currentDraft,
        messageSubject: currentDraft.messageSubject ?? null,
        messageBody:
          currentDraft.messageBody ??
          currentDraft.emailBody ??
          currentDraft.smsText ??
          currentDraft.summary,
      },
      execution: {
        id: `local-notification-test-execution-${Date.now()}`,
        churchId: demoChurchId,
        draftId: currentDraft.id,
        targetType: currentDraft.targetType,
        targetId: currentDraft.targetId,
        channel: currentDraft.channel,
        audienceLabel: currentDraft.audienceLabel,
        summary: currentDraft.summary,
        messageSubject: currentDraft.messageSubject ?? null,
        messageBody:
          currentDraft.messageBody ??
          currentDraft.emailBody ??
          currentDraft.smsText ??
          currentDraft.summary,
        emailSubject: currentDraft.emailSubject,
        emailBody: currentDraft.emailBody,
        smsText: currentDraft.smsText,
        actionLabel: currentDraft.actionLabel,
        actionUrl: currentDraft.actionUrl,
        actorLabel: payload.actorLabel,
        deliveryTarget: `Operator test inbox for ${payload.actorLabel}`,
        status: "tested",
        provider: "mock",
        providerReference: `mock-tested-${currentDraft.channel}-${Date.now()}`,
        sentAt: new Date().toISOString(),
      },
    };
  }
}
