import type {
  Assignment,
  EarlyAccessLead,
  EarlyAccessLeadInput,
  Event,
  Task,
  Team,
} from "../../../../packages/shared/src/domain.js";

import {
  demoActivity,
  demoChurchId,
  demoDashboardData,
  type ActivityItem,
  type DashboardData,
} from "./demoData";

const apiBaseUrl = "http://localhost:4000";

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function loadDashboardData(): Promise<DashboardData> {
  try {
    const [events, tasks, teams, activity] = await Promise.all([
      getJson<{ data: Event[] }>(`/churches/${demoChurchId}/events`),
      getJson<{ data: Task[] }>(`/churches/${demoChurchId}/tasks`),
      getJson<{ data: Team[] }>(`/churches/${demoChurchId}/teams`),
      getJson<{ data: ActivityItem[] }>(`/churches/${demoChurchId}/activity`),
    ]);

    const assignmentResponses = await Promise.all(
      events.data.map((event) =>
        getJson<{ data: Assignment[] }>(
          `/churches/${demoChurchId}/events/${event.id}/assignments`,
        ),
      ),
    );

    return {
      source: "mock-api",
      events: events.data,
      assignments: assignmentResponses.flatMap((response) => response.data),
      tasks: tasks.data,
      teams: teams.data,
      activity: activity.data ?? demoActivity,
    };
  } catch {
    return demoDashboardData;
  }
}

export interface EventWorkspaceData extends DashboardData {
  event: Event | null;
  assignmentsForEvent: Assignment[];
  tasksForEvent: Task[];
  team: Team | null;
}

export async function loadEventWorkspace(eventId: string): Promise<EventWorkspaceData> {
  const dashboard = await loadDashboardData();
  const event = dashboard.events.find((item) => item.id === eventId) ?? null;
  const assignmentsForEvent = dashboard.assignments.filter((item) => item.eventId === eventId);
  const tasksForEvent = dashboard.tasks.filter((item) => item.eventId === eventId);
  const team = event
    ? dashboard.teams.find((item) => item.id === event.teamId) ?? null
    : null;

  return {
    ...dashboard,
    event,
    assignmentsForEvent,
    tasksForEvent,
    team,
  };
}

export async function submitEarlyAccessLead(
  payload: EarlyAccessLeadInput,
): Promise<{ source: "mock-api" | "local-fallback"; lead: EarlyAccessLead }> {
  try {
    const response = await fetch(`${apiBaseUrl}/early-access`, {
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
