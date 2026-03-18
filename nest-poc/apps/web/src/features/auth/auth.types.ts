export type ChurchRole = 'owner' | 'admin' | 'leader' | 'coordinator';

export type AuthMembership = {
  id: string;
  churchId: string;
  churchName: string;
  churchSlug: string;
  roles: ChurchRole[];
  status: 'active' | 'invited' | 'disabled';
};

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
  isActive: boolean;
  memberships: AuthMembership[];
  primaryChurchId: string | null;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthSession = {
  user: AuthUser;
  tokens: AuthTokens;
  currentChurchId: string | null;
};
