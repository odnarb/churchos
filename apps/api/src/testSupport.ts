import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";

import { resetAuditLogForTests } from "./audit/audit.repository.js";
import { resetSessionStoreForTests } from "./auth/sessionStore.js";
import { resetDataStoreForTests } from "./data/store.js";

export async function withIsolatedApiState(run: () => Promise<void>) {
  const tempDir = await mkdtemp(join(tmpdir(), "churchos-api-test-"));
  const originalMode = process.env.CHURCHOS_DATA_MODE;
  const originalAuditPath = process.env.CHURCHOS_AUDIT_LOG_PATH;
  const originalDbPath = process.env.CHURCHOS_MOCK_DB_PATH;
  const originalSessionPath = process.env.CHURCHOS_SESSION_STORE_PATH;

  process.env.CHURCHOS_DATA_MODE = "mock";
  process.env.CHURCHOS_AUDIT_LOG_PATH = join(tempDir, "audit-log.json");
  process.env.CHURCHOS_MOCK_DB_PATH = join(tempDir, "mock-db.json");
  process.env.CHURCHOS_SESSION_STORE_PATH = join(tempDir, "operator-sessions.json");
  resetAuditLogForTests();
  resetDataStoreForTests();
  resetSessionStoreForTests();

  try {
    await run();
  } finally {
    if (originalMode === undefined) {
      delete process.env.CHURCHOS_DATA_MODE;
    } else {
      process.env.CHURCHOS_DATA_MODE = originalMode;
    }

    if (originalAuditPath === undefined) {
      delete process.env.CHURCHOS_AUDIT_LOG_PATH;
    } else {
      process.env.CHURCHOS_AUDIT_LOG_PATH = originalAuditPath;
    }

    if (originalDbPath === undefined) {
      delete process.env.CHURCHOS_MOCK_DB_PATH;
    } else {
      process.env.CHURCHOS_MOCK_DB_PATH = originalDbPath;
    }

    if (originalSessionPath === undefined) {
      delete process.env.CHURCHOS_SESSION_STORE_PATH;
    } else {
      process.env.CHURCHOS_SESSION_STORE_PATH = originalSessionPath;
    }

    resetAuditLogForTests();
    resetDataStoreForTests();
    resetSessionStoreForTests();
    await rm(tempDir, { force: true, recursive: true });
  }
}
