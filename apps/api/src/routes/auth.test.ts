import assert from "node:assert/strict";
import test from "node:test";

import { resetSessionStoreForTests } from "../auth/sessionStore.js";
import { authRouter } from "./auth.js";
import { invokeRouter } from "../testRouter.js";
import { withIsolatedApiState } from "../testSupport.js";

test("auth routes sign in, persist session across reset, and sign out cleanly", async () => {
  await withIsolatedApiState(async () => {
    const missingSession = await invokeRouter(authRouter, {
      method: "GET",
      url: "/session",
    });
    assert.equal(missingSession.statusCode, 401);

    const invalidSignIn = await invokeRouter(authRouter, {
      body: {
        email: "admin@gracecommunity.church",
        password: "wrong-password",
      },
      method: "POST",
      url: "/sign-in",
    });
    assert.equal(invalidSignIn.statusCode, 401);

    const signIn = await invokeRouter(authRouter, {
      body: {
        email: "admin@gracecommunity.church",
        password: "churchos-admin",
      },
      method: "POST",
      url: "/sign-in",
    });

    assert.equal(signIn.statusCode, 200);
    assert.equal((signIn.body as { data: { email: string } }).data.email, "admin@gracecommunity.church");
    const cookie = signIn.headers["set-cookie"];
    assert.equal(typeof cookie, "string");
    const sessionCookie = cookie as string;

    const currentSession = await invokeRouter(authRouter, {
      headers: {
        cookie: sessionCookie,
      },
      method: "GET",
      url: "/session",
    });
    assert.equal(currentSession.statusCode, 200);
    assert.equal((currentSession.body as { data: { role: string } }).data.role, "admin");

    resetSessionStoreForTests();

    const restoredSession = await invokeRouter(authRouter, {
      headers: {
        cookie: sessionCookie,
      },
      method: "GET",
      url: "/session",
    });
    assert.equal(restoredSession.statusCode, 200);
    assert.equal((restoredSession.body as { data: { email: string } }).data.email, "admin@gracecommunity.church");

    const signOut = await invokeRouter(authRouter, {
      headers: {
        cookie: sessionCookie,
      },
      method: "POST",
      url: "/sign-out",
    });
    assert.equal(signOut.statusCode, 200);

    const clearedSession = await invokeRouter(authRouter, {
      headers: {
        cookie: sessionCookie,
      },
      method: "GET",
      url: "/session",
    });
    assert.equal(clearedSession.statusCode, 401);
  });
});

test("auth routes reject malformed sign-in payloads and missing sessions", async () => {
  await withIsolatedApiState(async () => {
    const invalidPayload = await invokeRouter(authRouter, {
      body: {
        email: "   ",
        password: "   ",
      },
      method: "POST",
      url: "/sign-in",
    });
    assert.equal(invalidPayload.statusCode, 400);
    assert.deepEqual(invalidPayload.body, { error: "invalid_sign_in" });

    const nullPayload = await invokeRouter(authRouter, {
      body: null,
      method: "POST",
      url: "/sign-in",
    });
    assert.equal(nullPayload.statusCode, 400);
    assert.deepEqual(nullPayload.body, { error: "invalid_sign_in" });

    const anonymousSignOut = await invokeRouter(authRouter, {
      method: "POST",
      url: "/sign-out",
    });
    assert.equal(anonymousSignOut.statusCode, 200);
    assert.equal(
      anonymousSignOut.headers["set-cookie"],
      "churchos_operator_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
    );

    const missingSession = await invokeRouter(authRouter, {
      headers: {
        cookie: "churchos_operator_session=missing-token",
      },
      method: "GET",
      url: "/session",
    });
    assert.equal(missingSession.statusCode, 401);
    assert.deepEqual(missingSession.body, { error: "session_not_found" });
  });
});
