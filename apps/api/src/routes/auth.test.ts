import assert from "node:assert/strict";
import test from "node:test";

import { resetSessionStoreForTests } from "../auth/sessionStore.js";
import { invokeApp } from "../testRouter.js";
import { withIsolatedApiState } from "../testSupport.js";

test("auth routes sign in, persist session across reset, and sign out cleanly", async () => {
  await withIsolatedApiState(async () => {
    const missingSession = await invokeApp({
      method: "GET",
      url: "/auth/session",
    });
    assert.equal(missingSession.statusCode, 401);

    const invalidSignIn = await invokeApp({
      body: {
        email: "admin@gracecommunity.church",
        password: "wrong-password",
      },
      method: "POST",
      url: "/auth/sign-in",
    });
    assert.equal(invalidSignIn.statusCode, 401);

    const signIn = await invokeApp({
      body: {
        email: "admin@gracecommunity.church",
        password: "churchos-admin",
      },
      method: "POST",
      url: "/auth/sign-in",
    });

    assert.equal(signIn.statusCode, 200);
    assert.equal((signIn.body as { data: { email: string } }).data.email, "admin@gracecommunity.church");
    const cookie = signIn.headers["set-cookie"];
    assert.equal(typeof cookie, "string");
    const sessionCookie = cookie as string;

    const currentSession = await invokeApp({
      headers: {
        cookie: sessionCookie,
      },
      method: "GET",
      url: "/auth/session",
    });
    assert.equal(currentSession.statusCode, 200);
    assert.equal((currentSession.body as { data: { role: string } }).data.role, "admin");

    resetSessionStoreForTests();

    const restoredSession = await invokeApp({
      headers: {
        cookie: sessionCookie,
      },
      method: "GET",
      url: "/auth/session",
    });
    assert.equal(restoredSession.statusCode, 200);
    assert.equal((restoredSession.body as { data: { email: string } }).data.email, "admin@gracecommunity.church");

    const signOut = await invokeApp({
      headers: {
        cookie: sessionCookie,
      },
      method: "POST",
      url: "/auth/sign-out",
    });
    assert.equal(signOut.statusCode, 200);

    const clearedSession = await invokeApp({
      headers: {
        cookie: sessionCookie,
      },
      method: "GET",
      url: "/auth/session",
    });
    assert.equal(clearedSession.statusCode, 401);
  });
});

test("auth routes reject malformed sign-in payloads and missing sessions", async () => {
  await withIsolatedApiState(async () => {
    const invalidPayload = await invokeApp({
      body: {
        email: "   ",
        password: "   ",
      },
      method: "POST",
      url: "/auth/sign-in",
    });
    assert.equal(invalidPayload.statusCode, 400);
    assert.deepEqual(invalidPayload.body, { error: "invalid_sign_in" });

    const nullPayload = await invokeApp({
      body: null,
      method: "POST",
      url: "/auth/sign-in",
    });
    assert.equal(nullPayload.statusCode, 400);
    assert.deepEqual(nullPayload.body, { error: "invalid_sign_in" });

    const anonymousSignOut = await invokeApp({
      method: "POST",
      url: "/auth/sign-out",
    });
    assert.equal(anonymousSignOut.statusCode, 200);
    assert.equal(
      anonymousSignOut.headers["set-cookie"],
      "churchos_operator_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
    );

    const missingSession = await invokeApp({
      headers: {
        cookie: "churchos_operator_session=missing-token",
      },
      method: "GET",
      url: "/auth/session",
    });
    assert.equal(missingSession.statusCode, 401);
    assert.deepEqual(missingSession.body, { error: "session_not_found" });
  });
});
