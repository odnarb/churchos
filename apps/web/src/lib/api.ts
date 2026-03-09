import type {
  Assignment,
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
