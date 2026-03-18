export type AuthPayload = {
  sub: string;
  email: string;
  tokenType: 'access';
};

export type RefreshPayload = {
  sub: string;
  sessionId: string;
  tokenType: 'refresh';
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};
