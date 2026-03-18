import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ApiError } from '../../lib/api';
import { clearSession, readSession, writeSession } from './authStorage';
import { login, logout, me, refresh, setCurrentChurch, toAuthSession } from './authApi';
import type { AuthMembership, AuthSession, AuthUser } from './auth.types';

type AuthContextValue = {
  user: AuthUser | null;
  currentChurchId: string | null;
  currentMembership: AuthMembership | null;
  activeMemberships: AuthMembership[];
  accessToken: string | null;
  isInitializing: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  setCurrentChurchId: (churchId: string) => Promise<void>;
  withFreshAccessToken: <T>(request: (accessToken: string) => Promise<T>) => Promise<T>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getSessionFromStorage(): AuthSession | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return readSession();
}

function getActiveMemberships(user: AuthUser): AuthMembership[] {
  return user.memberships.filter((membership) => membership.status === 'active');
}

function resolveCurrentChurchId(user: AuthUser, preferredChurchId: string | null): string | null {
  const activeMemberships = getActiveMemberships(user);

  if (preferredChurchId && activeMemberships.some((membership) => membership.churchId === preferredChurchId)) {
    return preferredChurchId;
  }

  if (
    user.primaryChurchId &&
    activeMemberships.some((membership) => membership.churchId === user.primaryChurchId)
  ) {
    return user.primaryChurchId;
  }

  return activeMemberships[0]?.churchId ?? null;
}

function withResolvedChurchId(session: AuthSession, preferredChurchId: string | null): AuthSession {
  return {
    ...session,
    currentChurchId: resolveCurrentChurchId(session.user, preferredChurchId),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => getSessionFromStorage());
  const [isInitializing, setIsInitializing] = useState(true);

  const writeNextSession = useCallback((nextSession: AuthSession | null) => {
    setSession(nextSession);

    if (nextSession) {
      writeSession(nextSession);
      return;
    }

    clearSession();
  }, []);

  const signOut = useCallback(async () => {
    const current = session;

    try {
      if (current?.tokens.refreshToken) {
        await logout(current.tokens.refreshToken);
      }
    } finally {
      writeNextSession(null);
    }
  }, [session, writeNextSession]);

  const refreshCurrentSession = useCallback(async () => {
    const current = readSession();

    if (!current?.tokens.refreshToken) {
      throw new Error('No refresh token available');
    }

    const refreshed = await refresh(current.tokens.refreshToken);
    const nextSession = withResolvedChurchId(toAuthSession(refreshed), current.currentChurchId ?? null);
    writeNextSession(nextSession);

    return nextSession;
  }, [writeNextSession]);

  useEffect(() => {
    let cancelled = false;

    const initialize = async () => {
      const stored = getSessionFromStorage();

      if (!stored) {
        if (!cancelled) {
          setSession(null);
          setIsInitializing(false);
        }
        return;
      }

      try {
        const user = await me(stored.tokens.accessToken);

        if (!cancelled) {
          const nextSession = withResolvedChurchId({ ...stored, user }, stored.currentChurchId ?? null);
          writeNextSession(nextSession);
        }
      } catch {
        try {
          const nextSession = await refreshCurrentSession();

          if (!cancelled) {
            writeNextSession(nextSession);
          }
        } catch {
          if (!cancelled) {
            writeNextSession(null);
          }
        }
      } finally {
        if (!cancelled) {
          setIsInitializing(false);
        }
      }
    };

    initialize();

    return () => {
      cancelled = true;
    };
  }, [refreshCurrentSession, writeNextSession]);

  const signIn = useCallback(async (email: string, password: string) => {
    const result = await login({ email, password });
    const nextSession = withResolvedChurchId(toAuthSession(result), null);
    writeNextSession(nextSession);
  }, [writeNextSession]);

  const withFreshAccessToken = useCallback(
    async <T,>(request: (accessToken: string) => Promise<T>): Promise<T> => {
      const currentSession = session ?? readSession();

      if (!currentSession?.tokens.accessToken) {
        throw new Error('No active session');
      }

      try {
        return await request(currentSession.tokens.accessToken);
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 401) {
          throw error;
        }

        try {
          const nextSession = await refreshCurrentSession();
          return await request(nextSession.tokens.accessToken);
        } catch (refreshError) {
          await signOut();
          throw refreshError;
        }
      }
    },
    [session, refreshCurrentSession, signOut],
  );

  const setCurrentChurchId = useCallback(
    async (churchId: string) => {
      const user = await withFreshAccessToken((accessToken) => setCurrentChurch(churchId, accessToken));

      setSession((currentSession) => {
        if (!currentSession) {
          return currentSession;
        }

        const nextSession = withResolvedChurchId({ ...currentSession, user }, churchId);
        writeSession(nextSession);
        return nextSession;
      });
    },
    [withFreshAccessToken],
  );

  const activeMemberships = useMemo(
    () => (session ? getActiveMemberships(session.user) : []),
    [session],
  );

  const currentMembership = useMemo(() => {
    if (!session?.currentChurchId) {
      return null;
    }

    return activeMemberships.find((membership) => membership.churchId === session.currentChurchId) ?? null;
  }, [activeMemberships, session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      currentChurchId: session?.currentChurchId ?? null,
      currentMembership,
      activeMemberships,
      accessToken: session?.tokens.accessToken ?? null,
      isInitializing,
      signIn,
      signOut,
      setCurrentChurchId,
      withFreshAccessToken,
    }),
    [session, currentMembership, activeMemberships, isInitializing, signIn, signOut, setCurrentChurchId, withFreshAccessToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
