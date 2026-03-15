import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

import {
  createNotificationDraftRecord,
  listActivity,
  listNotificationDrafts,
  listNotificationExecutions,
  resetDataStoreForTests,
  sendNotificationDraftRecord,
  testSendNotificationDraftRecord,
} from "./store.js";

async function withIsolatedMockStore(run: () => Promise<void>) {
  const tempDir = await mkdtemp(join(tmpdir(), "churchos-store-test-"));
  const originalMode = process.env.CHURCHOS_DATA_MODE;
  const originalPath = process.env.CHURCHOS_MOCK_DB_PATH;

  process.env.CHURCHOS_DATA_MODE = "mock";
  process.env.CHURCHOS_MOCK_DB_PATH = join(tempDir, "mock-db.json");
  resetDataStoreForTests();

  try {
    await run();
  } finally {
    if (originalMode === undefined) {
      delete process.env.CHURCHOS_DATA_MODE;
    } else {
      process.env.CHURCHOS_DATA_MODE = originalMode;
    }

    if (originalPath === undefined) {
      delete process.env.CHURCHOS_MOCK_DB_PATH;
    } else {
      process.env.CHURCHOS_MOCK_DB_PATH = originalPath;
    }

    resetDataStoreForTests();
    await rm(tempDir, { force: true, recursive: true });
  }
}

test("test-send records a tested execution and keeps the draft prepared", async () => {
  await withIsolatedMockStore(async () => {
    const result = await testSendNotificationDraftRecord("notification-1", {
      actorLabel: "Avery Cole",
    });

    assert.ok(result);
    assert.equal(result.draft.status, "prepared");
    assert.equal(result.execution.status, "tested");
    assert.equal(result.execution.deliveryTarget, "Operator test inbox for Avery Cole");

    const drafts = await listNotificationDrafts();
    const executions = await listNotificationExecutions();
    const activity = await listActivity();

    assert.equal(drafts[0]?.status, "prepared");
    assert.equal(executions[0]?.status, "tested");
    assert.equal(activity[0]?.type, "notification.tested");
  });
});

test("live send records a sent execution and marks the draft sent", async () => {
  await withIsolatedMockStore(async () => {
    const result = await sendNotificationDraftRecord("notification-1", {
      actorLabel: "Avery Cole",
    });

    assert.ok(result);
    assert.equal(result.draft.status, "sent");
    assert.equal(result.execution.status, "sent");

    const drafts = await listNotificationDrafts();
    const executions = await listNotificationExecutions();
    const activity = await listActivity();

    assert.equal(drafts[0]?.status, "sent");
    assert.equal(executions[0]?.status, "sent");
    assert.equal(activity[0]?.type, "notification.sent");
  });
});

test("sent drafts cannot be sent again", async () => {
  await withIsolatedMockStore(async () => {
    const firstSend = await sendNotificationDraftRecord("notification-1", {
      actorLabel: "Avery Cole",
    });

    assert.ok(firstSend);

    const secondSend = await sendNotificationDraftRecord("notification-1", {
      actorLabel: "Avery Cole",
    });
    assert.equal(secondSend, null);
  });
});

test("notification drafts reject invalid targets", async () => {
  await withIsolatedMockStore(async () => {
    const draft = await createNotificationDraftRecord({
      targetType: "assignment",
      targetId: "missing-assignment",
      channel: "sms",
      audienceLabel: "Hospitality team leads",
      summary: "Need coverage",
      messageSubject: null,
      messageBody: null,
      emailSubject: null,
      emailBody: null,
      smsText: "Need coverage",
      actionLabel: null,
      actionUrl: null,
    });

    assert.equal(draft, null);
  });
});
