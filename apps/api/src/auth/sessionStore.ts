import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import type { RequestHandler } from "express";

import {
  createOperatorSession,
  findDemoOperatorAccount,
  type OperatorSession,
} from "./demoAccounts.js";
import {
  getDataStoreMode,
  loadFirestoreRuntimeDocument,
  persistFirestoreRuntimeDocument,
} from "../data/storage.js";

export const operatorSessionCookieName = "churchos_operator_session";

const repoRootPath = fileURLToPath(new URL("../../../../", import.meta.url));
const sessionDocumentId = "churchos-local-sessions";
const sessionTtlSeconds = 60 * 60 * 24 * 7;

interface PersistedOperatorSessionRecord {
  createdAt: string;
  expiresAt: string;
  session: OperatorSession;
  token: string;
}

interface SessionStoreSnapshot {
  sessions: PersistedOperatorSessionRecord[];
}

let sessionStorePromise: Promise<Map<string, PersistedOperatorSessionRecord>> | null = null;
let sessionWriteChain: Promise<void> = Promise.resolve();

function getSessionStoreFilePath() {
  const configuredPath = process.env.CHURCHOS_SESSION_STORE_PATH?.trim();

  return configuredPath && configuredPath.length > 0
    ? resolve(repoRootPath, configuredPath)
    : resolve(repoRootPath, "data/runtime/operator-sessions.json");
}

function parseCookies(cookieHeader: string | undefined) {
  if (!cookieHeader) {
    return new Map<string, string>();
  }

  return new Map(
    cookieHeader
      .split(";")
      .map((part) => part.trim())
      .filter((part) => part.includes("="))
      .map((part) => {
        const separatorIndex = part.indexOf("=");
        const key = part.slice(0, separatorIndex);
        const value = part.slice(separatorIndex + 1);

        return [key, decodeURIComponent(value)] as const;
      }),
  );
}

function createInitialSnapshot(): SessionStoreSnapshot {
  return {
    sessions: [],
  };
}

function normalizeSnapshot(snapshot: Partial<SessionStoreSnapshot>): SessionStoreSnapshot {
  return {
    sessions: Array.isArray(snapshot.sessions)
      ? snapshot.sessions.filter((item): item is PersistedOperatorSessionRecord =>
          Boolean(
            item &&
              typeof item === "object" &&
              typeof item.token === "string" &&
              typeof item.createdAt === "string" &&
              typeof item.expiresAt === "string" &&
              item.session &&
              typeof item.session === "object",
          ),
        )
      : [],
  };
}

function hasExpired(record: PersistedOperatorSessionRecord, now = Date.now()) {
  return new Date(record.expiresAt).getTime() <= now;
}

async function persistSnapshot(snapshot: SessionStoreSnapshot) {
  if (getDataStoreMode() === "firestore") {
    await persistFirestoreRuntimeDocument(sessionDocumentId, snapshot);
    return;
  }

  const sessionStoreFilePath = getSessionStoreFilePath();
  await mkdir(dirname(sessionStoreFilePath), { recursive: true });
  await writeFile(sessionStoreFilePath, JSON.stringify(snapshot, null, 2));
}

async function loadSnapshot() {
  if (getDataStoreMode() === "firestore") {
    const snapshot = await loadFirestoreRuntimeDocument(sessionDocumentId, createInitialSnapshot);
    return normalizeSnapshot(snapshot);
  }

  try {
    const raw = await readFile(getSessionStoreFilePath(), "utf8");
    return normalizeSnapshot(JSON.parse(raw) as Partial<SessionStoreSnapshot>);
  } catch {
    const initial = createInitialSnapshot();
    await persistSnapshot(initial);
    return initial;
  }
}

async function getSessionStore() {
  if (!sessionStorePromise) {
    sessionStorePromise = (async () => {
      const snapshot = await loadSnapshot();
      const store = new Map(snapshot.sessions.map((item) => [item.token, item]));
      const now = Date.now();
      let removedExpired = false;

      for (const [token, record] of store.entries()) {
        if (hasExpired(record, now)) {
          store.delete(token);
          removedExpired = true;
        }
      }

      if (removedExpired) {
        await persistSnapshot({ sessions: [...store.values()] });
      }

      return store;
    })();
  }

  return sessionStorePromise;
}

async function mutateSessionStore<T>(
  mutate: (store: Map<string, PersistedOperatorSessionRecord>) => Promise<T> | T,
) {
  const store = await getSessionStore();
  const result = await mutate(store);

  sessionWriteChain = sessionWriteChain.then(() =>
    persistSnapshot({
      sessions: [...store.values()],
    }),
  );
  await sessionWriteChain;

  return result;
}

export function readOperatorSessionToken(cookieHeader: string | undefined) {
  return parseCookies(cookieHeader).get(operatorSessionCookieName) ?? null;
}

export async function getOperatorSessionByToken(token: string | null) {
  if (!token) {
    return null;
  }

  const store = await getSessionStore();
  const record = store.get(token) ?? null;

  if (!record) {
    return null;
  }

  if (hasExpired(record)) {
    await mutateSessionStore(async (mutableStore) => {
      mutableStore.delete(token);
    });
    return null;
  }

  return record.session;
}

export async function getOperatorSessionFromRequest(cookieHeader: string | undefined) {
  return getOperatorSessionByToken(readOperatorSessionToken(cookieHeader));
}

export async function createOperatorSessionForCredentials(email: string, password: string) {
  const account = findDemoOperatorAccount(email);

  if (!account || account.password !== password) {
    return null;
  }

  const token = randomUUID();
  const session = createOperatorSession(account);
  const createdAt = new Date().toISOString();
  const expiresAt = new Date(Date.now() + sessionTtlSeconds * 1000).toISOString();

  await mutateSessionStore(async (store) => {
    store.set(token, {
      token,
      createdAt,
      expiresAt,
      session,
    });
  });

  return {
    token,
    session,
  };
}

export async function clearOperatorSession(token: string | null) {
  if (!token) {
    return;
  }

  await mutateSessionStore(async (store) => {
    store.delete(token);
  });
}

export function createSessionCookie(token: string) {
  return `${operatorSessionCookieName}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${sessionTtlSeconds}`;
}

export function clearSessionCookie() {
  return `${operatorSessionCookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export const requireOperatorSession: RequestHandler = async (req, res, next) => {
  const session = await getOperatorSessionFromRequest(req.headers.cookie);

  if (!session) {
    res.status(401).json({
      error: "unauthorized",
      message: "Operator session required.",
    });
    return;
  }

  res.locals.operatorSession = session;
  next();
};

export function resetSessionStoreForTests() {
  sessionStorePromise = null;
  sessionWriteChain = Promise.resolve();
}

export { getSessionStoreFilePath };
