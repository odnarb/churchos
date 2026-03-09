import type { MembershipRole } from "../../../../packages/shared/src/domain.js";
import { apiBaseUrl } from "./api";
import type { AppRoute } from "./routes";

export interface OperatorSession {
  churchName: string;
  displayName: string;
  email: string;
  personId: string;
  role: MembershipRole;
  signedInAt: string;
}

export interface DemoOperatorAccount {
  churchName: string;
  displayName: string;
  email: string;
  label: string;
  password: string;
  personId: string;
  role: MembershipRole;
}

export class AuthRequestError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthRequestError";
    this.status = status;
  }
}

export const demoOperatorAccounts: DemoOperatorAccount[] = [
  {
    label: "Admin",
    displayName: "Brandon Admin",
    email: "admin@gracecommunity.church",
    password: "churchos-admin",
    personId: "user-admin-1",
    role: "admin",
    churchName: "Grace Community Church",
  },
  {
    label: "Ops leader",
    displayName: "Avery Cole",
    email: "avery@gracecommunity.church",
    password: "churchos-leader",
    personId: "user-ops-pastor",
    role: "leader",
    churchName: "Grace Community Church",
  },
  {
    label: "Coordinator",
    displayName: "Jordan Ellis",
    email: "jordan@gracecommunity.church",
    password: "churchos-coordinator",
    personId: "user-youth-lead",
    role: "coordinator",
    churchName: "Grace Community Church",
  },
];

function createAuthHeaders() {
  return {
    "Content-Type": "application/json",
  };
}

async function getAuthJson<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    credentials: "include",
    ...init,
    headers: {
      ...createAuthHeaders(),
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new AuthRequestError(`Request failed with ${response.status}`, response.status);
  }

  return response.json() as Promise<T>;
}

export async function loadOperatorSession() {
  try {
    const result = await getAuthJson<{ data: OperatorSession }>("/auth/session", {
      method: "GET",
    });

    return result.data;
  } catch (error) {
    if (error instanceof AuthRequestError && error.status === 401) {
      return null;
    }

    throw error;
  }
}

export async function signInOperator(email: string, password: string) {
  const result = await getAuthJson<{ data: OperatorSession }>("/auth/sign-in", {
    method: "POST",
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
    }),
  });

  return result.data;
}

export async function signOutOperator() {
  await getAuthJson<{ data: { status: string } }>("/auth/sign-out", {
    method: "POST",
  });
}

export function roleLabel(role: MembershipRole) {
  return role.charAt(0).toUpperCase() + role.slice(1);
}

export function canAccessRouteKind(role: MembershipRole, kind: AppRoute["kind"]) {
  if (kind === "landing" || kind === "signin") {
    return true;
  }

  if (role === "owner" || role === "admin") {
    return true;
  }

  if (role === "leader") {
    return kind !== "teams";
  }

  return (
    kind === "dashboard" ||
    kind === "calendar" ||
    kind === "event" ||
    kind === "serving" ||
    kind === "tasks" ||
    kind === "activity"
  );
}

export function defaultRouteForRole(role: MembershipRole) {
  if (role === "owner" || role === "admin" || role === "leader") {
    return "/app";
  }

  return "/app/calendar";
}
