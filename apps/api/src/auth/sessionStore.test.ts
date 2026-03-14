import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

import {
  clearOperatorSession,
  createOperatorSessionForCredentials,
  getOperatorSessionByToken,
  readOperatorSessionToken,
  resetSessionStoreForTests,
} from "./sessionStore.js";

async function withIsolatedSessionStore(run: () => Promise<void>) {
  const tempDir = await mkdtemp(join(tmpdir(), "churchos-session-test-"));
  const originalMode = process.env.CHURCHOS_DATA_MODE;
  const originalPath = process.env.CHURCHOS_SESSION_STORE_PATH;

  process.env.CHURCHOS_DATA_MODE = "mock";
  process.env.CHURCHOS_SESSION_STORE_PATH = join(tempDir, "operator-sessions.json");
  resetSessionStoreForTests();

  try {
    await run();
  } finally {
    if (originalMode === undefined) {
      delete process.env.CHURCHOS_DATA_MODE;
    } else {
      process.env.CHURCHOS_DATA_MODE = originalMode;
    }

    if (originalPath === undefined) {
      delete process.env.CHURCHOS_SESSION_STORE_PATH;
    } else {
      process.env.CHURCHOS_SESSION_STORE_PATH = originalPath;
    }

    resetSessionStoreForTests();
    await rm(tempDir, { force: true, recursive: true });
  }
}

test("operator sessions survive a cache reset in mock mode", async () => {
  await withIsolatedSessionStore(async () => {
    const result = await createOperatorSessionForCredentials(
      "admin@gracecommunity.church",
      "churchos-admin",
    );

    assert.ok(result);
    assert.equal(result.session.email, "admin@gracecommunity.church");

    resetSessionStoreForTests();

    const restoredSession = await getOperatorSessionByToken(result.token);
    assert.ok(restoredSession);
    assert.equal(restoredSession.email, "admin@gracecommunity.church");
  });
});

test("operator sign-out clears the persisted session token", async () => {
  await withIsolatedSessionStore(async () => {
    const result = await createOperatorSessionForCredentials(
      "avery@gracecommunity.church",
      "churchos-leader",
    );

    assert.ok(result);
    await clearOperatorSession(result.token);
    resetSessionStoreForTests();

    const restoredSession = await getOperatorSessionByToken(result.token);
    assert.equal(restoredSession, null);
    assert.equal(
      readOperatorSessionToken(`foo=bar; churchos_operator_session=${encodeURIComponent(result.token)}`),
      result.token,
    );
  });
});
