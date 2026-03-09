import type { MembershipRole } from "../../../../packages/shared/src/domain.js";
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

const operatorSessionStorageKey = "churchos.operator-session";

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

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function findDemoOperatorAccount(email: string) {
  const normalizedEmail = normalizeEmail(email);

  return demoOperatorAccounts.find((account) => account.email === normalizedEmail) ?? null;
}

export function createOperatorSession(email: string): OperatorSession {
  const account = findDemoOperatorAccount(email);

  if (!account) {
    throw new Error("Unknown demo operator account.");
  }

  return {
    churchName: account.churchName,
    displayName: account.displayName,
    email: account.email,
    personId: account.personId,
    role: account.role,
    signedInAt: new Date().toISOString(),
  };
}

export function isDemoOperatorLogin(email: string, password: string) {
  const account = findDemoOperatorAccount(email);

  return account ? account.password === password : false;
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

export function loadOperatorSession() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(operatorSessionStorageKey);

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<OperatorSession>;

    if (
      typeof parsed.email !== "string" ||
      typeof parsed.displayName !== "string" ||
      typeof parsed.churchName !== "string" ||
      typeof parsed.signedInAt !== "string"
    ) {
      return null;
    }

    if (typeof parsed.role === "string" && typeof parsed.personId === "string") {
      return parsed as OperatorSession;
    }

    const account = findDemoOperatorAccount(parsed.email);

    if (!account) {
      return null;
    }

    return {
      churchName: parsed.churchName,
      displayName: parsed.displayName,
      email: parsed.email,
      personId: account.personId,
      role: account.role,
      signedInAt: parsed.signedInAt,
    };
  } catch {
    return null;
  }
}

export function persistOperatorSession(session: OperatorSession) {
  window.localStorage.setItem(operatorSessionStorageKey, JSON.stringify(session));
}

export function clearOperatorSession() {
  window.localStorage.removeItem(operatorSessionStorageKey);
}

export { operatorSessionStorageKey };
