import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { Injectable } from "@nestjs/common";

import type { MembershipRole } from "../../../../packages/shared/src/domain.js";
import {
  getDataStoreMode,
  loadFirestoreRuntimeDocument,
  persistFirestoreRuntimeDocument,
} from "../data/storage.js";

const repoRootPath = fileURLToPath(new URL("../../../../", import.meta.url));
const auditDocumentId = "churchos-local-audit-log";
const maxAuditEntries = 500;

export type AuditOutcome = "failure" | "success";

export interface AuditLogEntry {
  id: string;
  churchId: string;
  type: string;
  outcome: AuditOutcome;
  actorEmail: string | null;
  actorPersonId: string | null;
  actorRole: MembershipRole | null;
  reason: string | null;
  createdAt: string;
  metadata: Record<string, string | number | boolean | null>;
}

export interface AuditLogInput {
  churchId: string;
  type: string;
  outcome: AuditOutcome;
  actorEmail?: string | null;
  actorPersonId?: string | null;
  actorRole?: MembershipRole | null;
  reason?: string | null;
  metadata?: Record<string, string | number | boolean | null>;
}

interface AuditLogSnapshot {
  entries: AuditLogEntry[];
}

let auditLogPromise: Promise<AuditLogSnapshot> | null = null;
let auditWriteChain: Promise<void> = Promise.resolve();

function getAuditLogFilePath() {
  const configuredPath = process.env.CHURCHOS_AUDIT_LOG_PATH?.trim();

  return configuredPath && configuredPath.length > 0
    ? resolve(repoRootPath, configuredPath)
    : resolve(repoRootPath, "data/runtime/audit-log.json");
}

function createInitialSnapshot(): AuditLogSnapshot {
  return {
    entries: [],
  };
}

function normalizeEntry(entry: Partial<AuditLogEntry>): AuditLogEntry | null {
  if (
    typeof entry.id !== "string" ||
    typeof entry.churchId !== "string" ||
    typeof entry.type !== "string" ||
    (entry.outcome !== "success" && entry.outcome !== "failure") ||
    typeof entry.createdAt !== "string"
  ) {
    return null;
  }

  return {
    id: entry.id,
    churchId: entry.churchId,
    type: entry.type,
    outcome: entry.outcome,
    actorEmail: typeof entry.actorEmail === "string" ? entry.actorEmail : null,
    actorPersonId: typeof entry.actorPersonId === "string" ? entry.actorPersonId : null,
    actorRole: entry.actorRole ?? null,
    reason: typeof entry.reason === "string" ? entry.reason : null,
    createdAt: entry.createdAt,
    metadata:
      entry.metadata && typeof entry.metadata === "object" && !Array.isArray(entry.metadata)
        ? entry.metadata
        : {},
  };
}

function normalizeSnapshot(snapshot: Partial<AuditLogSnapshot>): AuditLogSnapshot {
  return {
    entries: Array.isArray(snapshot.entries)
      ? snapshot.entries
          .map((entry) => normalizeEntry(entry))
          .filter((entry): entry is AuditLogEntry => Boolean(entry))
      : [],
  };
}

async function persistSnapshot(snapshot: AuditLogSnapshot) {
  if (getDataStoreMode() === "firestore") {
    await persistFirestoreRuntimeDocument(auditDocumentId, snapshot);
    return;
  }

  const auditLogFilePath = getAuditLogFilePath();
  await mkdir(dirname(auditLogFilePath), { recursive: true });
  await writeFile(auditLogFilePath, JSON.stringify(snapshot, null, 2));
}

async function loadSnapshot() {
  if (getDataStoreMode() === "firestore") {
    const snapshot = await loadFirestoreRuntimeDocument(auditDocumentId, createInitialSnapshot);
    return normalizeSnapshot(snapshot);
  }

  try {
    const raw = await readFile(getAuditLogFilePath(), "utf8");
    return normalizeSnapshot(JSON.parse(raw) as Partial<AuditLogSnapshot>);
  } catch {
    const initial = createInitialSnapshot();
    await persistSnapshot(initial);
    return initial;
  }
}

async function getAuditLogSnapshot() {
  if (!auditLogPromise) {
    auditLogPromise = loadSnapshot();
  }

  return auditLogPromise;
}

async function mutateAuditLog<T>(mutate: (snapshot: AuditLogSnapshot) => T | Promise<T>) {
  const snapshot = await getAuditLogSnapshot();
  const result = await mutate(snapshot);

  snapshot.entries = snapshot.entries.slice(0, maxAuditEntries);
  auditLogPromise = Promise.resolve(snapshot);
  auditWriteChain = auditWriteChain.then(() => persistSnapshot(snapshot));
  await auditWriteChain;

  return result;
}

export abstract class AuditRepository {
  abstract append(input: AuditLogInput): Promise<AuditLogEntry>;
  abstract listForChurch(churchId: string): Promise<AuditLogEntry[]>;
}

@Injectable()
export class StoreAuditRepository implements AuditRepository {
  async append(input: AuditLogInput) {
    return mutateAuditLog((snapshot) => {
      const entry: AuditLogEntry = {
        id: `audit-${randomUUID()}`,
        churchId: input.churchId,
        type: input.type,
        outcome: input.outcome,
        actorEmail: input.actorEmail ?? null,
        actorPersonId: input.actorPersonId ?? null,
        actorRole: input.actorRole ?? null,
        reason: input.reason ?? null,
        createdAt: new Date().toISOString(),
        metadata: input.metadata ?? {},
      };

      snapshot.entries.unshift(entry);

      return entry;
    });
  }

  async listForChurch(churchId: string) {
    const snapshot = await getAuditLogSnapshot();

    return snapshot.entries.filter((entry) => entry.churchId === churchId);
  }
}

export function resetAuditLogForTests() {
  auditLogPromise = null;
  auditWriteChain = Promise.resolve();
}

export { getAuditLogFilePath };
