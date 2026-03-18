import { Injectable } from '@nestjs/common';

export type AuthSession = {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  revokedAt?: string;
};

@Injectable()
export class AuthSessionRepository {
  private readonly sessions = new Map<string, AuthSession>();

  save(session: AuthSession): AuthSession {
    this.sessions.set(session.id, session);
    return session;
  }

  findById(sessionId: string): AuthSession | undefined {
    return this.sessions.get(sessionId);
  }

  revokeById(sessionId: string): void {
    const session = this.sessions.get(sessionId);

    if (!session || session.revokedAt) {
      return;
    }

    this.sessions.set(sessionId, {
      ...session,
      revokedAt: new Date().toISOString(),
    });
  }

  isActive(session: AuthSession): boolean {
    if (session.revokedAt) {
      return false;
    }

    return new Date(session.expiresAt).getTime() > Date.now();
  }
}
