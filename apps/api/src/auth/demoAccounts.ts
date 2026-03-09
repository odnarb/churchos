import type { MembershipRole } from "../../../../packages/shared/src/domain.js";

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
  password: string;
  personId: string;
  role: MembershipRole;
}

export const demoOperatorAccounts: DemoOperatorAccount[] = [
  {
    displayName: "Brandon Admin",
    email: "admin@gracecommunity.church",
    password: "churchos-admin",
    personId: "user-admin-1",
    role: "admin",
    churchName: "Grace Community Church",
  },
  {
    displayName: "Avery Cole",
    email: "avery@gracecommunity.church",
    password: "churchos-leader",
    personId: "user-ops-pastor",
    role: "leader",
    churchName: "Grace Community Church",
  },
  {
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

export function createOperatorSession(account: DemoOperatorAccount): OperatorSession {
  return {
    churchName: account.churchName,
    displayName: account.displayName,
    email: account.email,
    personId: account.personId,
    role: account.role,
    signedInAt: new Date().toISOString(),
  };
}
