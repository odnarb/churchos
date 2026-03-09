export interface OperatorSession {
  churchName: string;
  displayName: string;
  email: string;
  signedInAt: string;
}

const operatorSessionStorageKey = "churchos.operator-session";

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function deriveDisplayName(email: string) {
  const localPart = email.split("@")[0] ?? "operator";
  const parts = localPart
    .split(/[._-]+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return "Church Operator";
  }

  return parts.map((part) => titleCase(part)).join(" ");
}

export function createOperatorSession(email: string): OperatorSession {
  const normalizedEmail = email.trim().toLowerCase();

  return {
    churchName: "Grace Community Church",
    displayName: deriveDisplayName(normalizedEmail),
    email: normalizedEmail,
    signedInAt: new Date().toISOString(),
  };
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

    return JSON.parse(raw) as OperatorSession;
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
