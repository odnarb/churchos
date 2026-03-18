export type AppRoute =
  | { kind: "landing" }
  | { kind: "signin" }
  | { kind: "assignmentResponse"; assignmentId: string }
  | { kind: "sermonStudio" }
  | { kind: "dashboard" }
  | { kind: "calendar" }
  | { kind: "people" }
  | { kind: "teams" }
  | { kind: "event"; eventId: string }
  | { kind: "serving"; eventId: string }
  | { kind: "tasks" }
  | { kind: "activity" };

export function parseAppRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, "") || "/";

  if (normalized === "/app" || normalized === "/app/sermons") {
    return { kind: "sermonStudio" };
  }

  if (normalized === "/app/dashboard") {
    return { kind: "dashboard" };
  }

  if (normalized === "/signin") {
    return { kind: "signin" };
  }

  if (normalized.startsWith("/respond/assignments/")) {
    return {
      kind: "assignmentResponse",
      assignmentId: normalized.slice("/respond/assignments/".length),
    };
  }

  if (normalized === "/app/calendar") {
    return { kind: "calendar" };
  }

  if (normalized === "/app/people") {
    return { kind: "people" };
  }

  if (normalized === "/app/teams") {
    return { kind: "teams" };
  }

  if (normalized.startsWith("/app/events/")) {
    return {
      kind: "event",
      eventId: normalized.slice("/app/events/".length),
    };
  }

  if (normalized.startsWith("/app/serving/")) {
    return {
      kind: "serving",
      eventId: normalized.slice("/app/serving/".length),
    };
  }

  if (normalized === "/app/tasks") {
    return { kind: "tasks" };
  }

  if (normalized === "/app/activity") {
    return { kind: "activity" };
  }

  return { kind: "landing" };
}
