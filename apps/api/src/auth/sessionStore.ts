import { randomUUID } from "node:crypto";

import type { RequestHandler } from "express";

import {
  createOperatorSession,
  findDemoOperatorAccount,
  type OperatorSession,
} from "./demoAccounts.js";

export const operatorSessionCookieName = "churchos_operator_session";

const sessionStore = new Map<string, OperatorSession>();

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

export function readOperatorSessionToken(cookieHeader: string | undefined) {
  return parseCookies(cookieHeader).get(operatorSessionCookieName) ?? null;
}

export function getOperatorSessionByToken(token: string | null) {
  if (!token) {
    return null;
  }

  return sessionStore.get(token) ?? null;
}

export function getOperatorSessionFromRequest(cookieHeader: string | undefined) {
  return getOperatorSessionByToken(readOperatorSessionToken(cookieHeader));
}

export function createOperatorSessionForCredentials(email: string, password: string) {
  const account = findDemoOperatorAccount(email);

  if (!account || account.password !== password) {
    return null;
  }

  const token = randomUUID();
  const session = createOperatorSession(account);

  sessionStore.set(token, session);

  return {
    token,
    session,
  };
}

export function clearOperatorSession(token: string | null) {
  if (!token) {
    return;
  }

  sessionStore.delete(token);
}

export function createSessionCookie(token: string) {
  return `${operatorSessionCookieName}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`;
}

export function clearSessionCookie() {
  return `${operatorSessionCookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export const requireOperatorSession: RequestHandler = (req, res, next) => {
  const session = getOperatorSessionFromRequest(req.headers.cookie);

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
