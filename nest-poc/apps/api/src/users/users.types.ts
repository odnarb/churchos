import type { SafeChurchMembership } from '../memberships/memberships.types';

export type UserRecord = {
  id: string;
  email: string;
  displayName: string;
  passwordHash: string;
  isActive: boolean;
  preferredChurchId: string | null;
};

export type SafeUser = Omit<UserRecord, 'passwordHash'> & {
  memberships: SafeChurchMembership[];
  primaryChurchId: string | null;
};
