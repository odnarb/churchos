import { requestJson } from '../../lib/api';
import type { AuthSession, AuthTokens, AuthUser } from './auth.types';

type LoginResponse = {
  tokens: AuthTokens;
  user: AuthUser;
};

type LoginPayload = {
  email: string;
  password: string;
};

type RefreshPayload = {
  refreshToken: string;
};

export function login(payload: LoginPayload): Promise<LoginResponse> {
  return requestJson<LoginResponse>('/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export function refresh(refreshToken: string): Promise<LoginResponse> {
  return requestJson<LoginResponse>('/auth/refresh', {
    method: 'POST',
    body: { refreshToken } satisfies RefreshPayload,
  });
}

export function logout(refreshToken: string): Promise<{ ok: true }> {
  return requestJson<{ ok: true }>('/auth/logout', {
    method: 'POST',
    body: { refreshToken } satisfies RefreshPayload,
  });
}

export function me(accessToken: string): Promise<AuthUser> {
  return requestJson<AuthUser>('/auth/me', {
    method: 'GET',
    accessToken,
  });
}

export function setCurrentChurch(churchId: string, accessToken: string): Promise<AuthUser> {
  return requestJson<AuthUser>('/auth/current-church', {
    method: 'POST',
    accessToken,
    body: { churchId },
  });
}

export function toAuthSession(response: LoginResponse): AuthSession {
  const activeMembershipIds = response.user.memberships
    .filter((membership) => membership.status === 'active')
    .map((membership) => membership.churchId);

  const currentChurchId =
    (response.user.primaryChurchId && activeMembershipIds.includes(response.user.primaryChurchId)
      ? response.user.primaryChurchId
      : null) ?? activeMembershipIds[0] ?? null;

  return {
    user: response.user,
    tokens: response.tokens,
    currentChurchId,
  };
}
