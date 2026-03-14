import { Router } from "express";

import {
  clearOperatorSession,
  clearSessionCookie,
  createOperatorSessionForCredentials,
  createSessionCookie,
  getOperatorSessionFromRequest,
  readOperatorSessionToken,
} from "../auth/sessionStore.js";

export const authRouter = Router();

function parseSignInBody(body: unknown) {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const email = typeof candidate.email === "string" ? candidate.email.trim().toLowerCase() : "";
  const password = typeof candidate.password === "string" ? candidate.password : "";

  if (email.length === 0 || password.trim().length === 0) {
    return null;
  }

  return {
    email,
    password,
  };
}

authRouter.get("/session", async (req, res) => {
  const session = await getOperatorSessionFromRequest(req.headers.cookie);

  if (!session) {
    res.status(401).json({ error: "session_not_found" });
    return;
  }

  res.json({ data: session });
});

authRouter.post("/sign-in", async (req, res) => {
  const input = parseSignInBody(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_sign_in" });
    return;
  }

  const result = await createOperatorSessionForCredentials(input.email, input.password);

  if (!result) {
    res.status(401).json({ error: "invalid_credentials" });
    return;
  }

  res.setHeader("Set-Cookie", createSessionCookie(result.token));
  res.json({ data: result.session });
});

authRouter.post("/sign-out", async (req, res) => {
  await clearOperatorSession(readOperatorSessionToken(req.headers.cookie));
  res.setHeader("Set-Cookie", clearSessionCookie());
  res.json({ data: { status: "signed_out" } });
});
