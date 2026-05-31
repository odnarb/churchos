export type AppRoute =
  | { kind: "landing" }
  | { kind: "signin" }
  | { kind: "assignmentResponse"; assignmentId: string }
  | { kind: "dashboard" }
  | { kind: "calendar" }
  | { kind: "people" }
  | { kind: "families" }
  | { kind: "family"; familyId: string }
  | { kind: "groups" }
  | { kind: "teams" }
  | { kind: "team"; teamId: string }
  | { kind: "event"; eventId: string }
  | { kind: "servingBoard" }
  | { kind: "serving"; eventId: string }
  | { kind: "tasks" }
  | { kind: "activity" }
  | { kind: "notifications" }
  | { kind: "administration" }
  | { kind: "marketplace" };

export function parseAppRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, "") || "/";

  if (normalized === "/" || normalized === "/app") {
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

  if (normalized === "/app/people/families") {
    return { kind: "families" };
  }

  if (normalized.startsWith("/app/people/families/")) {
    return {
      kind: "family",
      familyId: normalized.slice("/app/people/families/".length),
    };
  }

  if (normalized === "/app/people/groups") {
    return { kind: "groups" };
  }

  if (normalized === "/app/teams") {
    return { kind: "teams" };
  }

  if (normalized.startsWith("/app/teams/")) {
    return {
      kind: "team",
      teamId: normalized.slice("/app/teams/".length),
    };
  }

  if (normalized.startsWith("/app/events/")) {
    return {
      kind: "event",
      eventId: normalized.slice("/app/events/".length),
    };
  }

  if (normalized === "/app/serving") {
    return { kind: "servingBoard" };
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

  if (normalized === "/app/care") {
    return { kind: "tasks" };
  }

  if (normalized === "/app/activity") {
    return { kind: "activity" };
  }

  if (normalized === "/app/notifications") {
    return { kind: "notifications" };
  }

  if (normalized === "/app/administration") {
    return { kind: "administration" };
  }

  if (normalized === "/app/administration/marketplace") {
    return { kind: "marketplace" };
  }

  return { kind: "dashboard" };
}
