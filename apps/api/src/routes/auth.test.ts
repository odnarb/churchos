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
